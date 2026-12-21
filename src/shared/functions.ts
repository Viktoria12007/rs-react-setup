export function parsePage(value: string | null): number {
  if (value === null || !/^\d+$/u.test(value)) {
    return 1;
  }
  const page = Number(value);
  return Math.max(page, 1);
}
