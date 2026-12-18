import { RedisService } from './redis.service';
import { getKey, redis } from 'redis-service';

jest.mock('@repo/logger', () => ({ PinoNestLogger: class {} }));
jest.mock('redis-service', () => ({
  getKey: jest.fn(),
  redis: { eval: jest.fn(), del: jest.fn() },
}));

describe('OTP send quotas', () => {
  const env = process.env;
  let service: RedisService;
  const send = (target: string) =>
    service.checkOtpRateLimits(target, 'same-ingress', 'same-device');

  beforeEach(() => {
    jest.resetAllMocks();
    jest.useFakeTimers();
    process.env = {
      ...env, NODE_ENV: 'test', OTP_COOLDOWN_SECONDS: '7', OTP_MINUTE_LIMIT: '2',
      OTP_15MIN_LIMIT: '3', OTP_HOURLY_LIMIT: '4', OTP_DAILY_LIMIT: '6',
    };
    (redis.eval as jest.Mock).mockRejectedValue(new Error('local fallback'));
    service = new RedisService();
  });
  afterEach(() => {
    process.env = env;
    jest.useRealTimers();
  });

  it('isolates different recipients behind the same proxy', async () => {
    await send('1111111111');
    await expect(send('1111111111')).rejects.toMatchObject({ status: 429 });
    for (let i = 0; i < 40; i++) await send(String(9000000000 + i));
    await send('user@example.org');
  });

  it('does not charge rejected retries and preserves longer windows on login', async () => {
    await send('a');
    for (let i = 0; i < 8; i++) await expect(send('a')).rejects.toThrow('7 seconds');
    jest.advanceTimersByTime(7000);
    await send('a');
    jest.advanceTimersByTime(7000);
    await expect(send('a')).rejects.toThrow('46 seconds');
    jest.advanceTimersByTime(46000);
    await send('a');
    await service.resetOtpRateLimits('a');
    await send('a');
    await service.resetOtpRateLimits('a');
    await expect(send('a')).rejects.toThrow('3540 seconds');
  });

  it('passes only target keys and configured limits to Redis', async () => {
    (redis.eval as jest.Mock).mockResolvedValue(12);
    await expect(send('a')).rejects.toThrow('12 seconds');
    expect(redis.eval).toHaveBeenCalledWith(
      expect.any(String), 5, 'cooldown:otp:a', 'rate:otp:minute:a',
      'rate:otp:request:a', 'rate:otp:hourly:a', 'rate:otp:daily:a',
      1, 7, 2, 60, 3, 900, 4, 3600, 6, 86400,
    );
  });

  it('respects verification locks', async () => {
    (getKey as jest.Mock).mockResolvedValue(true);
    await expect(send('a')).rejects.toThrow('locked');
    expect(redis.eval).not.toHaveBeenCalled();
  });
});
