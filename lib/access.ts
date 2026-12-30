import { createHmac, timingSafeEqual } from "node:crypto";
import { isLocale } from "./i18n/config";
import { isProduction } from "./site";

/** Bandomosios svetainės apsauga bendru slaptažodžiu (aplinkos kintamasis SITE_PASSWORD). */
export const ACCESS_COOKIE = "tms_prieiga";
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 30;

const password = process.env.SITE_PASSWORD ?? "";
const sign = (secret: string) => createHmac("sha256", secret).update("tms-globe-bandomoji-svetaine").digest("hex");

function equal(a: string, b: string) {
  const left = Buffer.from(sign(a));
  const right = Buffer.from(sign(b));
  return timingSafeEqual(left, right);
}

/** Vietinėje aplinkoje be slaptažodžio svetainė atvira, „Vercel“ aplinkoje – ne. */
export const accessRequired = !isProduction && (password !== "" || Boolean(process.env.VERCEL));

export const accessToken = () => sign(password);
export const isPasswordValid = (value: string) => password !== "" && equal(value, password);
export const isTokenValid = (value: string | undefined) => password !== "" && !!value && equal(value, accessToken());

/** Po prisijungimo grąžinama tik į šios svetainės puslapius. */
export const safeReturnPath = (value: unknown) =>
  typeof value === "string" && (value === "/" || isLocale(value.split("/")[1])) && /^\/[\w/-]*$/.test(value) ? value : "/lt/";
