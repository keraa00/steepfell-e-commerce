const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const wholeCurrency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** "$109.95", or "$49" for whole amounts (thresholds, filter bounds). */
export function formatPrice(value: number): string {
  return Number.isInteger(value) ? wholeCurrency.format(value) : currency.format(value);
}

/** 90 → "1:30" */
export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(s / 60);
  const seconds = s % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function pluralize(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`;
}

export const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
