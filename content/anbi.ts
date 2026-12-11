/**
 * Alle wettelijke ANBI-gegevens en teksten voor /anbi/ op één plek.
 * Content is Nederlands; sluit aan op de publicatieplicht voor kerkgenootschappen.
 */

import { site } from "./site";

export const anbi = {
  statutoryName: "Kerkgenootschap LIFEHOUSE Amsterdam",
  legalForm: "Kerkgenootschap (erkende ANBI)",
  rsin: "856 142 517",
  kvk: "65513495",
  city: "Amsterdam",
  contactEmail: site.financeEmail,
  driveFolderUrl: "https://drive.google.com/drive/folders/1HgrMA1hJiVTdpb1SfdA9Qr38_usfGEvA",
  belastingdienstPeriodicGiftUrl:
    "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/programmas_en_formulieren/overeenkomst_periodieke_giften",
  periodicGiftMailto: `mailto:${site.financeEmail}?subject=${encodeURIComponent(
    "Aanvraag schenkingsovereenkomst — LIFEHOUSE Amsterdam",
  )}`,
} as const;

export type AnbiMetaRow = {
  term: string;
  value: string;
  sub?: string;
  href?: string;
  copyIban?: boolean;
};

export const anbiMetaRows: AnbiMetaRow[] = [
  { term: "Statutaire naam", value: anbi.statutoryName },
  { term: "Rechtsvorm", value: anbi.legalForm },
  { term: "RSIN / Fiscaal nr.", value: anbi.rsin },
  { term: "KvK-nummer", value: anbi.kvk },
  {
    term: "Adres",
    value: site.street,
    sub: `${site.city} · Vestigingsplaats ${anbi.city}`,
  },
  {
    term: "Contact",
    value: anbi.contactEmail,
    href: `mailto:${anbi.contactEmail}`,
    sub: "Voor financiële zaken, ANBI en periodieke giften",
  },
  {
    term: "Bankrekening",
    value: site.iban,
    sub: `t.n.v. ${site.name}`,
    copyIban: true,
  },
];

export const anbiIncludedDocs: string[] = [
  "Standaardformulier publicatieplicht Kerkgenootschappen",
  "Beleidsplan LIFEHOUSE Amsterdam",
  "Actuele jaarbegroting",
  "Jaarverslagen & financiële verantwoording",
];
