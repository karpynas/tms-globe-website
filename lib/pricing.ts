/**
 * Kainodaros skaičiuoklės parametrai ir formulė. Tai rinkodaros skaičiuoklė: ji nesusijusi su klientų
 * sutartimis, sistemoje fiksuojama apskaita ar išrašomomis sąskaitomis.
 *
 * Pakeitus reikšmę čia, ji pasikeičia skaičiuoklėje ir tekstuose visomis kalbomis.
 */
export const tariffs = {
  currency: "EUR",
  /** Už vieną valdomą nuosavą vilkiką per mėnesį. Savo vilkikais vežami užsakymai papildomai neapmokestinami. */
  truckPerMonth: 15,
  /** Už vieną išoriniam vežėjui perduotą ir įvykdytą užsakymą. Atšaukti, neįvykdyti ir dubliuoti neskaičiuojami. */
  forwardedOrder: 1,
  /** Preliminari minimali mėnesio kaina, kol ji nepatvirtinta galutinai. */
  monthlyMinimum: 50,
  /** Kaip pateikiamas PVM: „unconfirmed“ – sąlygos dar nepatvirtintos, „excluded“ – be PVM, „included“ – su PVM. */
  vat: "unconfirmed" as "unconfirmed" | "excluded" | "included",
};

/** slider – slankiklio pabaiga, max – didžiausias skaičius, kurį galima įrašyti į laukelį. */
export const limits = {
  trucks: { slider: 100, max: 9_999 },
  orders: { slider: 500, max: 99_999 },
};

/** Laukelio tekstas → sveikasis skaičius. Tuščias laukas yra 0, netinkama reikšmė (neigiama, trupmeninė, per didelė) – null. */
export function parseCount(text: string, max: number): number | null {
  const digits = text.replace(/\s/g, "");
  if (digits === "") return 0;
  if (!/^\d+$/.test(digits)) return null;
  const value = Number(digits);
  return value <= max ? value : null;
}

export type Quote =
  | { status: "invalid" | "empty" }
  | { status: "ready"; trucksTotal: number; ordersTotal: number; total: number; minimumApplied: boolean };

const isCount = (value: number | null): value is number => value !== null && Number.isSafeInteger(value) && value >= 0;

/** Mėnesio kaina = max(minimali kaina, vilkikai × tarifas + ekspedijuojami užsakymai × tarifas). */
export function calculateQuote(trucks: number | null, orders: number | null, rates = tariffs): Quote {
  if (!isCount(trucks) || !isCount(orders)) return { status: "invalid" };
  if (trucks === 0 && orders === 0) return { status: "empty" };
  const trucksTotal = trucks * rates.truckPerMonth;
  const ordersTotal = orders * rates.forwardedOrder;
  const sum = trucksTotal + ordersTotal;
  return {
    status: "ready",
    trucksTotal,
    ordersTotal,
    total: Math.max(rates.monthlyMinimum, sum),
    minimumApplied: sum < rates.monthlyMinimum,
  };
}

export const formatNumber = (value: number, locale = "lt") =>
  new Intl.NumberFormat(locale, { useGrouping: "always" }).format(value);

export const formatPrice = (value: number, locale = "lt") =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency: tariffs.currency,
    maximumFractionDigits: 0,
    useGrouping: "always",
  }).format(value);

/** Tarifai tekstams: „{truck}“, „{order}“ ir „{minimum}“ turinyje pakeičiami šiomis reikšmėmis. */
export const priceTokens = (locale = "lt") => ({
  truck: formatPrice(tariffs.truckPerMonth, locale),
  order: formatPrice(tariffs.forwardedOrder, locale),
  minimum: formatPrice(tariffs.monthlyMinimum, locale),
});
