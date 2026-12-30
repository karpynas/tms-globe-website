import { expect, test } from "@playwright/test";
import { calculateQuote, limits, parseCount, tariffs } from "../lib/pricing";

/* Formulės vienetų testai: naršyklė jiems nereikalinga. */
const total = (trucks: number | null, orders: number | null, rates?: typeof tariffs) => {
  const quote = calculateQuote(trucks, orders, rates);
  return quote.status === "ready" ? quote.total : quote.status;
};

test("kaina: vilkikai, ekspedijavimas ir mišri veikla", () => {
  expect(total(10, 0)).toBe(150);
  expect(total(0, 120)).toBe(120);
  expect(total(10, 50)).toBe(200);
  expect(total(limits.trucks.max, limits.orders.max)).toBe(9_999 * 15 + 99_999);
});

test("kaina: minimali suma ir jos riba", () => {
  expect(total(1, 0)).toBe(50);
  expect(total(0, 1)).toBe(50);
  expect(total(3, 4)).toBe(50);
  expect(calculateQuote(3, 5)).toMatchObject({ total: 50, minimumApplied: false });
  expect(calculateQuote(3, 4)).toMatchObject({ minimumApplied: true });
  expect(total(3, 6)).toBe(51);
});

test("kaina: nuliai ir netinkamos reikšmės pasiūlymo nesuformuoja", () => {
  expect(total(0, 0)).toBe("empty");
  for (const wrong of [-1, 1.5, NaN, Infinity, null]) {
    expect(total(wrong, 10)).toBe("invalid");
    expect(total(10, wrong)).toBe("invalid");
  }
});

test("kaina: pakeitus tarifus keičiasi rezultatas", () => {
  expect(total(10, 10, { ...tariffs, truckPerMonth: 20, forwardedOrder: 2, monthlyMinimum: 300 })).toBe(300);
  expect(total(20, 10, { ...tariffs, truckPerMonth: 20, forwardedOrder: 2, monthlyMinimum: 300 })).toBe(420);
});

test("laukelis: tekstas paverčiamas skaičiumi", () => {
  expect(parseCount("", 100)).toBe(0);
  expect(parseCount("007", 100)).toBe(7);
  expect(parseCount("1 000", 5000)).toBe(1000);
  for (const wrong of ["-5", "1,5", "1.5", "abc", "1e3", "101"]) expect(parseCount(wrong, 100)).toBeNull();
});
