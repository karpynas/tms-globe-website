import type { Locale } from "@/lib/i18n/config";

/** Horizontalios juostos: spalva ir aukštis (iš viso 16). */
const stripes: Partial<Record<Locale, [color: string, height: number][]>> = {
  lt: [["#fdb913", 5.34], ["#006a44", 5.33], ["#c1272d", 5.33]],
  de: [["#000", 5.34], ["#d00", 5.33], ["#ffce00", 5.33]],
  pl: [["#fff", 8], ["#dc143c", 8]],
  es: [["#aa151b", 4], ["#f1bf00", 8], ["#aa151b", 4]],
  uk: [["#0057b7", 8], ["#ffd700", 8]],
};
const columns: Partial<Record<Locale, [string, string, string]>> = {
  fr: ["#0055a4", "#fff", "#ef4135"],
  it: ["#009246", "#fff", "#ce2b37"],
};

function Pattern({ locale }: { locale: Locale }) {
  if (locale === "en")
    return (
      <>
        <path fill="#012169" d="M0 0h24v16H0z" />
        <path stroke="#fff" strokeWidth="3.200" d="M0 0l24 16M24 0L0 16" />
        <path stroke="#c8102e" strokeWidth="1.200" d="M0 0l24 16M24 0L0 16" />
        <path stroke="#fff" strokeWidth="5.400" d="M12 0v16M0 8h24" />
        <path stroke="#c8102e" strokeWidth="3.200" d="M12 0v16M0 8h24" />
      </>
    );
  const vertical = columns[locale];
  if (vertical) return vertical.map((color, i) => <path key={i} fill={color} d={`M${i * 8} 0h8v16h-8z`} />);
  const rows = stripes[locale] ?? [];
  return (
    <>
      {rows.map(([color, height], i) => {
        const top = rows.slice(0, i).reduce((sum, row) => sum + row[1], 0);
        return <path key={i} fill={color} d={`M0 ${top}h24v${height}H0z`} />;
      })}
      {locale === "es" && <path fill="#aa151b" d="M6 5.600h3.600v3.100a1.800 1.800 0 0 1-3.600 0zM6.400 4.300h2.800v.8H6.400z" />}
    </>
  );
}

/** Vienodo dydžio vėliavėlė kalbų meniu. Kalba, kuriai vėliava nerodoma (rusų), naudoja gaublį. */
export function Flag({ locale }: { locale: Locale }) {
  return (
    <svg width="24" height="16" viewBox="0 0 24 16" fill="none" aria-hidden="true" data-flag={locale}>
      <Pattern locale={locale} />
    </svg>
  );
}
