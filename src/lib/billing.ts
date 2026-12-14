/** Billing helpers — pure functions, no UI */

/**
 * Default policy: per-minute billing.
 * usageCharge = round(hourlyRate * (elapsedMinutes / 60))
 * Does not charge every second; uses whole minutes elapsed.
 */
export function calculateUsageCharge(
  hourlyRate: number,
  startedAtIso: string,
  endedAtIso?: string
): { minutes: number; charge: number } {
  if (!hourlyRate || hourlyRate <= 0) {
    const mins = getElapsedMinutes(startedAtIso, endedAtIso);
    return { minutes: mins, charge: 0 };
  }
  const minutes = getElapsedMinutes(startedAtIso, endedAtIso);
  const charge = Math.round(hourlyRate * (minutes / 60));
  return { minutes, charge };
}

export function getElapsedMinutes(
  startedAtIso: string,
  endedAtIso?: string
): number {
  const start = new Date(startedAtIso).getTime();
  const end = endedAtIso ? new Date(endedAtIso).getTime() : Date.now();
  const ms = Math.max(0, end - start);
  return Math.floor(ms / 60000);
}

export function getElapsedSeconds(
  startedAtIso: string,
  endedAtIso?: string
): number {
  const start = new Date(startedAtIso).getTime();
  const end = endedAtIso ? new Date(endedAtIso).getTime() : Date.now();
  return Math.max(0, Math.floor((end - start) / 1000));
}

/** Format as HH:MM:SS from total seconds */
export function formatTimer(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${h.toString().padStart(2, "0")}:${m
    .toString()
    .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function calculateTax(subtotal: number, taxPercent: number): number {
  return Math.round((subtotal * taxPercent) / 100);
}

export function calculateFinalAmount(parts: {
  usageCharge: number;
  foodTotal: number;
  tax: number;
  discount: number;
  extraCharges: number;
}): number {
  return Math.max(
    0,
    parts.usageCharge +
      parts.foodTotal +
      parts.tax +
      parts.extraCharges -
      parts.discount
  );
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

export function generateOrderNumber(seq: number, prefix = "UB"): string {
  return `${prefix}-${String(1000 + seq)}`;
}

export function generateInvoiceNumber(seq: number, prefix = "INV"): string {
  const year = new Date().getFullYear();
  return `${prefix}-${year}-${String(seq).padStart(4, "0")}`;
}
