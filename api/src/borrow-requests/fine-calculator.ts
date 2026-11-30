/** Calculates a non-negative fine for days elapsed after the due date. */
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (ratePerDay <= 0 || returnDate.getTime() <= dueDate.getTime()) {
    return 0;
  }

  const dueCalendarDay = Date.UTC(
    dueDate.getUTCFullYear(),
    dueDate.getUTCMonth(),
    dueDate.getUTCDate(),
  );
  const returnCalendarDay = Date.UTC(
    returnDate.getUTCFullYear(),
    returnDate.getUTCMonth(),
    returnDate.getUTCDate(),
  );
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const lateDays = Math.max(0, Math.ceil((returnCalendarDay - dueCalendarDay) / millisecondsPerDay));
  return Number((lateDays * ratePerDay).toFixed(2));
}
