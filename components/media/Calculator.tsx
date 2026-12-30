"use client";

import { useId, useState } from "react";
import { calculatorTexts } from "@/content/special";
import { useI18n } from "@/lib/i18n/client";
import { track } from "@/lib/integrations/analytics";
import { calculateQuote, formatNumber, formatPrice, limits, parseCount, tariffs } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import styles from "./calculator.module.css";

const start = { trucks: "10", orders: "50" };

export function Calculator() {
  const { locale, content } = useI18n();
  const t = content(calculatorTexts);
  const [trucks, setTrucks] = useState(start.trucks);
  const [orders, setOrders] = useState(start.orders);
  const truckCount = parseCount(trucks, limits.trucks.max);
  const orderCount = parseCount(orders, limits.orders.max);
  const quote = calculateQuote(truckCount, orderCount);
  const ready = quote.status === "ready";

  return (
    <div className={styles.calculator} data-tone="white">
      <h2>{t.title}</h2>
      <Amount text={t.trucks} error={t.invalid} value={trucks} count={truckCount} limit={limits.trucks} onChange={setTrucks} onUse={() => track({ name: "calculator_use", field: "trucks" })} />
      <Amount text={t.orders} error={t.invalid} value={orders} count={orderCount} limit={limits.orders} onChange={setOrders} onUse={() => track({ name: "calculator_use", field: "orders" })} />
      <div className={styles.result} aria-live="polite">
        {ready ? (
          <>
            <div className={styles.total}>
              <p>{t.resultTitle}</p>
              <p className={styles.price}>{formatPrice(quote.total, locale)}</p>
              <p>{t.perMonth}</p>
            </div>
            <dl>
              <Line label={t.summaryTrucks} count={truckCount ?? 0} rate={tariffs.truckPerMonth} sum={quote.trucksTotal} />
              <Line label={t.summaryOrders} count={orderCount ?? 0} rate={tariffs.forwardedOrder} sum={quote.ordersTotal} />
              {quote.minimumApplied && (
                <div data-minimum="">
                  <dt>{t.minimumApplied}</dt>
                  <dd>{formatPrice(tariffs.monthlyMinimum, locale)}</dd>
                </div>
              )}
            </dl>
          </>
        ) : (
          <p className={styles.message}>{quote.status === "empty" ? t.empty : t.fix}</p>
        )}
      </div>
      <p className={styles.note}>
        {t.minimumNote} {t.vat[tariffs.vat]} {t.note}
      </p>
      <div className={styles.actions}>
        <Button action={{ label: t.trial, dialog: "trial", variant: "primary" }} />
        <Button action={{ label: t.consultation, dialog: "consultation", variant: "secondary" }} />
      </div>
    </div>
  );
}

function Line({ label, count, rate, sum }: { label: string; count: number; rate: number; sum: number }) {
  const { locale } = useI18n();
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <span>{formatNumber(count, locale)} × {formatPrice(rate, locale)}</span> {formatPrice(sum, locale)}
      </dd>
    </div>
  );
}

type AmountProps = {
  text: { label: string; hint: string };
  error: string;
  value: string;
  count: number | null;
  limit: { slider: number; max: number };
  onChange: (value: string) => void;
  /** Kai lankytojas baigia keisti reikšmę. */
  onUse: () => void;
};

function Amount({ text, error, value, count, limit, onChange, onUse }: AmountProps) {
  const { locale } = useI18n();
  const id = useId();
  const position = Math.min(count ?? 0, limit.slider);
  return (
    <div className={styles.amount}>
      <div>
        <label htmlFor={id}>{text.label}</label>
        <p id={`${id}-hint`}>{text.hint}</p>
      </div>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={7}
        value={value}
        aria-invalid={count === null || undefined}
        aria-describedby={count === null ? `${id}-error` : `${id}-hint`}
        onFocus={(event) => event.target.select()}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => {
          if (count === null || String(count) === value) return;
          onChange(String(count));
        }}
      />
      <input
        type="range"
        min={0}
        max={limit.slider}
        value={position}
        aria-label={text.label}
        style={{ "--filled": `${(position / limit.slider) * 100}%` } as React.CSSProperties}
        onChange={(event) => onChange(event.target.value)}
        onPointerUp={onUse}
        onKeyUp={onUse}
      />
      {count === null && (
        <p id={`${id}-error`} className={styles.error}>
          {error.replace("{max}", formatNumber(limit.max, locale))}
        </p>
      )}
    </div>
  );
}
