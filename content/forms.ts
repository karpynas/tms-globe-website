import type { DialogId } from "./types";

export type FieldName = "name" | "company" | "contact" | "message" | "country" | "email" | "phone" | "trucks";

export type FormField = {
  name: FieldName;
  label: string;
  placeholder: string;
  required?: boolean;
  /** Klaidos tekstas, kai laukas neužpildytas arba užpildytas netinkamai. */
  error?: string;
  type?: "text" | "email" | "tel" | "select";
  /** „El. paštas arba telefonas“ – tinka bet kuris iš jų. */
  validate?: "contact" | "email" | "phone";
  options?: string[];
  autoComplete?: string;
  defaultValue?: string;
};

export type FormContent = {
  title: string;
  description: string;
  fields: FormField[];
  submit: string;
  errorSummary: string;
  privacy: string;
  success: { title: string; text: string; again: string };
};

const nameField: FormField = {
  name: "name",
  label: "Vardas",
  placeholder: "Įveskite vardą",
  required: true,
  error: "Įveskite vardą",
  autoComplete: "given-name",
};
const companyField: FormField = {
  name: "company",
  label: "Įmonė",
  placeholder: "Įmonės pavadinimas",
  required: true,
  error: "Įveskite įmonės pavadinimą",
  autoComplete: "organization",
};
const contactField: FormField = {
  name: "contact",
  label: "El. paštas arba telefonas",
  placeholder: "vardas@imone.lt",
  required: true,
  error: "Nurodykite el. paštą arba telefoną",
  validate: "contact",
  autoComplete: "email",
};
const requestErrors = "Užklausa neišsiųsta. Užpildykite pažymėtus laukus.";
const requestPrivacy = "Duomenis naudosime tik atsakyti į jūsų užklausą.";
const requestAgain = "Pateikti kitą užklausą";

/**
 * Konsultacijų rezervavimo kalendorius. Kol adresas nenustatytas, rodoma tik užklausos forma.
 * Prijungiant aplinkoje nurodomas NEXT_PUBLIC_CONSULTATION_CALENDAR_URL ir svetainė surenkama iš naujo.
 */
export const consultationCalendar = {
  url: process.env.NEXT_PUBLIC_CONSULTATION_CALENDAR_URL,
  label: "Pasirinkti laiką kalendoriuje",
  text: "Arba palikite kontaktus, ir laiką suderinsime kartu.",
};

export const forms: Record<DialogId, FormContent> = {
  demo: {
    title: "Užsisakykite demonstraciją",
    description: "Parodysime sistemą pagal jūsų darbo eigą. Užtenka vieno kontakto.",
    fields: [
      nameField,
      companyField,
      contactField,
      { name: "message", label: "Kas jums aktualu?", placeholder: "Pvz., planavimas, remontai, sąskaitos" },
    ],
    submit: "Užsisakyti demonstraciją",
    errorSummary: requestErrors,
    privacy: requestPrivacy,
    success: {
      title: "Užklausa gauta",
      text: "Susisieksime nurodytu kontaktu ir suderinsime demonstracijos laiką.",
      again: requestAgain,
    },
  },
  needs: {
    title: "Aptarkime jūsų poreikius",
    description:
      "Papasakokite, kas šiandien užima daugiausia laiko. Galime padėti ir tada, kai jau turite kitą TMS.",
    fields: [
      nameField,
      companyField,
      contactField,
      { name: "message", label: "Kas jums aktualu?", placeholder: "Pvz., procesai, automatizavimas, integracija" },
    ],
    submit: "Aptarti poreikius",
    errorSummary: requestErrors,
    privacy: requestPrivacy,
    success: {
      title: "Užklausa gauta",
      text: "Susisieksime nurodytu kontaktu ir suderinsime pokalbio laiką.",
      again: requestAgain,
    },
  },
  consultation: {
    title: "Nemokama 30 minučių konsultacija",
    description: "Aptarsime jūsų įmonės situaciją, poreikius ir galimas tolesnes kryptis.",
    fields: [
      nameField,
      companyField,
      contactField,
      { name: "message", label: "Ką norėtumėte aptarti?", placeholder: "Pvz., procesai, sistemos diegimas, AI" },
    ],
    submit: "Registruotis konsultacijai",
    errorSummary: requestErrors,
    privacy: requestPrivacy,
    success: {
      title: "Užklausa gauta",
      text: "Laikas dar nerezervuotas. Susisieksime nurodytu kontaktu ir jį suderinsime.",
      again: requestAgain,
    },
  },
  offer: {
    title: "Gaukite pasiūlymą",
    description: "Palikite kontaktus. Parengsime kainą pagal jūsų vilkikų ir užsakymų skaičių.",
    fields: [
      nameField,
      companyField,
      contactField,
      {
        name: "message",
        label: "Vilkikai ir perduodami užsakymai",
        placeholder: "Pvz., 12 vilkikų, 40 užsakymų per mėnesį",
      },
    ],
    submit: "Gauti pasiūlymą",
    errorSummary: requestErrors,
    privacy: requestPrivacy,
    success: {
      title: "Užklausa gauta",
      text: "Parengsime pasiūlymą ir susisieksime nurodytu kontaktu.",
      again: requestAgain,
    },
  },
  trial: {
    title: "Išbandykite 30 dienų nemokamai",
    description:
      "Užpildykite formą ir susisieksime dėl bandomosios paskyros. Jei pirma norite pamatyti sistemą kartu su mumis, užsisakykite demonstraciją.",
    fields: [
      companyField,
      {
        name: "country",
        label: "Šalis",
        placeholder: "Pasirinkite šalį",
        required: true,
        error: "Pasirinkite šalį",
        type: "select",
        autoComplete: "country-name",
        options: [
          "Lietuva", "Latvija", "Estija", "Lenkija", "Vokietija", "Airija", "Austrija", "Belgija", "Bulgarija",
          "Čekija", "Danija", "Graikija", "Ispanija", "Italija", "Jungtinė Karalystė", "Kipras", "Kroatija",
          "Liuksemburgas", "Malta", "Moldova", "Nyderlandai", "Norvegija", "Portugalija", "Prancūzija", "Rumunija",
          "Slovakija", "Slovėnija", "Suomija", "Švedija", "Šveicarija", "Turkija", "Ukraina", "Vengrija", "Kita šalis",
        ],
      },
      {
        name: "email",
        label: "El. paštas",
        placeholder: "vardas@imone.lt",
        required: true,
        error: "Įveskite el. pašto adresą",
        type: "email",
        validate: "email",
        autoComplete: "email",
      },
      {
        name: "phone",
        label: "Telefonas",
        placeholder: "+370",
        required: true,
        error: "Įveskite telefono numerį",
        type: "tel",
        validate: "phone",
        autoComplete: "tel",
      },
      {
        name: "trucks",
        label: "Vilkikų skaičius",
        placeholder: "Pasirinkite, pvz., 1–10",
        type: "select",
        options: ["1–10", "11–30", "31–50", "51–100", "Daugiau nei 100", "Vilkikų neturime"],
      },
    ],
    submit: "Pateikti prašymą",
    errorSummary: "Prašymas neišsiųstas. Užpildykite pažymėtus laukus.",
    privacy: "Duomenis naudosime tik atsakyti į jūsų prašymą.",
    success: {
      title: "Prašymas gautas",
      text: "Susisieksime nurodytu kontaktu dėl bandomosios paskyros.",
      again: "Pateikti kitą prašymą",
    },
  },
};
