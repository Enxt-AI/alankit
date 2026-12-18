// All security decisions and mutations happen in one Redis operation.
export const TAKE_SIGNUP = `
  local raw = redis.call('GET', KEYS[1])
  if not raw or redis.call('PTTL', KEYS[1]) <= 0 then return nil end
  redis.call('DEL', KEYS[1])
  return raw
`;

export const CONSUME_OTP = `
  if redis.call('EXISTS', KEYS[2]) == 1 then return -2 end
  if ARGV[3] ~= '' then
    local proof = redis.call('GET', KEYS[3])
    if not proof or cjson.decode(proof) ~= ARGV[3] then return -3 end
  end
  local raw = redis.call('GET', KEYS[1])
  local ttl = redis.call('PTTL', KEYS[1])
  if not raw or ttl <= 0 then return -1 end
  local record = cjson.decode(raw)
  if record.otp == ARGV[1] and record.retries < tonumber(ARGV[2]) then
    redis.call('DEL', KEYS[1])
    if ARGV[3] ~= '' then redis.call('DEL', KEYS[3]) end
    return 0
  end
  record.retries = record.retries + 1
  if record.retries >= tonumber(ARGV[2]) then
    redis.call('SET', KEYS[2], 'true', 'EX', 900)
    redis.call('DEL', KEYS[1])
    return -2
  end
  redis.call('SET', KEYS[1], cjson.encode(record), 'PX', ttl)
  return tonumber(ARGV[2]) - record.retries
`;

export const RELEASE_LOCK = `
  if redis.call('GET', KEYS[1]) == ARGV[1] then
    return redis.call('DEL', KEYS[1])
  end
  return 0
`;

export const UPDATE_DELIVERY = `
  local raw = redis.call('GET', KEYS[1])
  local ttl = redis.call('PTTL', KEYS[1])
  if not raw or ttl <= 0 then return 0 end
  local record = cjson.decode(raw)
  if record.otp ~= ARGV[1] then return 0 end
  record.deliveryStatus = ARGV[2]
  redis.call('SET', KEYS[1], cjson.encode(record), 'PX', ttl)
  return 1
`;

// Check every window before charging any of them. Denied resends cost nothing.
export const LIMIT_OTP_SEND = `
  local wait = 0
  for i, key in ipairs(KEYS) do
    -- Older cooldown keys stored a JSON boolean. Respect their remaining TTL.
    local count = tonumber(redis.call('GET', key) or '0') or 1
    if count >= tonumber(ARGV[2*i-1]) then
      wait = math.max(wait, redis.call('TTL', key), 1)
    end
  end
  if wait > 0 then return wait end
  for i, key in ipairs(KEYS) do
    if redis.call('INCR', key) == 1 then
      redis.call('EXPIRE', key, ARGV[2*i])
    end
  end
  return 0
`;
