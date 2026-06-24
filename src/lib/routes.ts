export function isTrackRoom(pathname: string): boolean {
  return /^\/tracks\/[^/]+$/.test(pathname);
}
