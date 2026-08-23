/** Currency and time helpers shared by the dashboard and the form. */

export const CURRENCY_SYMBOL = "₹";

/** 12500 -> "12,500" (Indian grouping, no decimals for whole amounts). */
export const formatAmount = (amount: number): string =>
  Math.abs(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });

/** "-" / "+" prefix used in front of the amount. */
export const signFor = (type: "income" | "expense") =>
  type === "income" ? "+" : "-";

/**
 * Transactions created by the form use `Date.now().toString()` as their id, so
 * a time can be recovered without touching the stored data model. Ids that are
 * not timestamps (the seeded rows) simply have no time.
 */
export const timeFromId = (id: string): string | null => {
  const numeric = Number(id);

  // Anything below this is not a plausible millisecond timestamp.
  if (!Number.isFinite(numeric) || numeric < 1_000_000_000_000) {
    return null;
  }

  const date = new Date(numeric);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const today = new Date();
  const isToday = date.toDateString() === today.toDateString();

  const time = date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  if (isToday) {
    return time;
  }

  const day = date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

  return `${day}, ${time}`;
};
