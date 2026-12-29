"use client";

import { useId, useState } from "react";
import { calculatorTexts as t } from "@/content/special";
import { calculateQuote, clampCount, formatNumber, tariffs } from "@/lib/pricing";
import { Button } from "@/components/ui/Button";
import styles from "./calculator.module.css";

export function Calculator() {
  const [trucks, setTrucks] = useState(10);
  const [orders, setOrders] = useState(0);
  const quote = calculateQuote(trucks, orders);

  return (
    <div className={styles.calculator} data-tone="white">
      <h2>{t.title}</h2>
      <Stepper label={t.trucks.label} hint={t.trucks.hint} value={trucks} onChange={setTrucks} />
      <Stepper label={t.orders.label} hint={t.orders.hint} value={orders} onChange={setOrders} />
      <dl className={styles.summary}>
        <div>
          <dt>{t.summaryTrucks}</dt>
          <dd>
            {formatNumber(trucks)} × {tariffs.truckPerMonth} € = {formatNumber(quote.trucksTotal)} €
          </dd>
        </div>
        <div>
          <dt>{t.summaryOrders}</dt>
          <dd>{quote.ordersTotal === null ? t.onRequest : `${formatNumber(quote.ordersTotal)} €`}</dd>
        </div>
      </dl>
      <div className={styles.result} aria-live="polite">
        <p>{t.resultTitle}</p>
        {quote.status === "empty" && <p className={styles.resultText}>{t.empty}</p>}
        {quote.status === "known" && (
          <>
            <p className={styles.price}>{formatNumber(quote.total ?? 0)} €</p>
            <p className={styles.period}>{t.perMonth}</p>
          </>
        )}
        {quote.status === "trucksOnly" && (
          <>
            <p className={styles.price}>{formatNumber(quote.trucksTotal)} €</p>
            <p className={styles.period}>{t.trucksOnly}</p>
          </>
        )}
        {quote.status === "ordersOnly" && (
          <>
            <p className={styles.resultText}>{t.onRequest}</p>
            <p className={styles.period}>{t.ordersOnly}</p>
          </>
        )}
      </div>
      <p className={styles.note}>{t.note}</p>
      <Button action={{ label: t.submit, dialog: "offer", variant: "primary" }} />
    </div>
  );
}

type StepperProps = { label: string; hint: string; value: number; onChange: (value: number) => void };

function Stepper({ label, hint, value, onChange }: StepperProps) {
  const id = useId();
  return (
    <div className={styles.stepper}>
      <div>
        <label htmlFor={id}>{label}</label>
        <p id={`${id}-hint`}>{hint}</p>
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label={`${label}: sumažinti`} onClick={() => onChange(clampCount(value - 1))}>
          −
        </button>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          aria-describedby={`${id}-hint`}
          value={value}
          onFocus={(event) => event.target.select()}
          onChange={(event) => onChange(clampCount(Number(event.target.value.replace(/\D/g, ""))))}
        />
        <button type="button" aria-label={`${label}: padidinti`} onClick={() => onChange(clampCount(value + 1))}>
          +
        </button>
      </div>
    </div>
  );
}
