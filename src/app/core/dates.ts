/** Date helpers that work on local yyyy-mm-dd strings, so time zones never shift a day. */
export function todayIso(): string {
  return toIso(new Date());
}

export function toIso(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function fromIso(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(iso: string, n: number): string {
  const d = fromIso(iso);
  d.setDate(d.getDate() + n);
  return toIso(d);
}

export function diffDays(fromIsoStr: string, toIsoStr: string): number {
  return Math.round((fromIso(toIsoStr).getTime() - fromIso(fromIsoStr).getTime()) / 86_400_000);
}

export function formatDate(iso: string, lang: 'en' | 'vi', withWeekday = true): string {
  return fromIso(iso).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', {
    weekday: withWeekday ? 'short' : undefined,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
