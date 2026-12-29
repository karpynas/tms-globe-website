/**
 * Kainodaros skaičiuoklė. Tarifai atitinka patvirtintą „Figma“ maketą.
 * Perduodamo užsakymo tarifas dar nepatvirtintas (null), todėl kaina jam neskaičiuojama.
 */
export const tariffs = {
  truckPerMonth: 15,
  transferredOrder: null as number | null,
};

export type Quote = {
  status: "empty" | "known" | "trucksOnly" | "ordersOnly";
  trucksTotal: number;
  ordersTotal: number | null;
  total: number | null;
};

export const MAX_COUNT = 9999;

export function clampCount(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(MAX_COUNT, Math.max(0, Math.trunc(value)));
}

export function calculateQuote(trucks: number, orders: number): Quote {
  const t = clampCount(trucks);
  const o = clampCount(orders);
  const trucksTotal = t * tariffs.truckPerMonth;
  const ordersTotal = o === 0 ? 0 : tariffs.transferredOrder === null ? null : o * tariffs.transferredOrder;
  if (t === 0 && o === 0) return { status: "empty", trucksTotal, ordersTotal, total: null };
  if (ordersTotal !== null) return { status: "known", trucksTotal, ordersTotal, total: trucksTotal + ordersTotal };
  return { status: t > 0 ? "trucksOnly" : "ordersOnly", trucksTotal, ordersTotal, total: null };
}

/** 1500 → „1 500“ (nedalomas tarpas). */
export const formatNumber = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
