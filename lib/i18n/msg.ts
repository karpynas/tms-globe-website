/** Pažymi verčiamą tekstą, kuris rodomas vėliau per t(): const labels = [msg("Naujas"), msg("Baigtas")]. */
export const msg = <Text extends string>(text: Text) => text;
