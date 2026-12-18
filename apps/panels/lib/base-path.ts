export function stripBasePath(pathname: string): string {
  return pathname;
}

export function withBasePath(path: string): string {
  return path.startsWith('/') ? path : `/${path}`;
}
