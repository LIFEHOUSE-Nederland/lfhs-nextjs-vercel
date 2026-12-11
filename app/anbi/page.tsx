import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import CopyIban from "@/components/CopyIban";
import Header from "@/components/Header";
import { ArrowBackIcon, ArrowUpRightIcon, FolderIcon } from "@/components/icons";
import { anbi, anbiIncludedDocs, anbiMetaRows } from "@/content/anbi";
import styles from "./Anbi.module.css";

const title = "ANBI — LIFEHOUSE Amsterdam";
const description =
  "Officiële ANBI-gegevens, RSIN, beleidsplan, beloningsbeleid en financiële verantwoording van Kerkgenootschap LIFEHOUSE Amsterdam.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://lifehouse.nl/anbi/",
  },
  openGraph: {
    title,
    description,
    url: "https://lifehouse.nl/anbi/",
    locale: "nl_NL",
    type: "website",
  },
};

export default function AnbiPage() {
  return (
    <>
      <Header />
      <main>
        <section className={`section ${styles.hero}`}>
          <Link href="/" className={styles.backLink}>
            <ArrowBackIcon />
            Terug naar home
          </Link>

          <div className="section-head">
            <p className="section-no">ANBI · transparantie</p>
            <h1 className="h2">
              anbi-<span className="lt">gegevens.</span>
            </h1>
          </div>

          <p className={styles.intro}>
            LIFEHOUSE Amsterdam is juridisch een kerkgenootschap met een officiële{" "}
            <strong>ANBI-status</strong> (Algemeen Nut Beogende Instelling). Giften en tienden zijn
            daardoor onder voorwaarden aftrekbaar van de inkomstenbelasting.
          </p>

          <div className={styles.overviewGrid}>
            <dl className={styles.metaList}>
              {anbiMetaRows.map((row) => (
                <div key={row.term} className={styles.metaRow}>
                  <dt>{row.term}</dt>
                  <dd>
                    {row.href ? <a href={row.href}>{row.value}</a> : row.value}
                    {row.sub && <small>{row.sub}</small>}
                    {row.copyIban && (
                      <div className={styles.copyWrap}>
                        <CopyIban />
                      </div>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <aside className={styles.docsCard} aria-labelledby="anbi-docs-heading">
              <p className={styles.cardLabel}>Openbare documenten (PDF)</p>
              <h2 id="anbi-docs-heading" className={styles.cardTitle}>
                Jaarverslagen, begrotingen &amp; beleidsplan
              </h2>
              <p className={styles.cardText}>
                Alle officiële ANBI-publicaties staan als downloadbare PDF in onze openbare
                documentenmap (alleen-lezen, zonder inloggen toegankelijk):
              </p>

              <ul className={styles.docList}>
                {anbiIncludedDocs.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>

              <div className={styles.cardActions}>
                <a
                  href={anbi.driveFolderUrl}
                  target="_blank"
                  rel="noopener"
                  className="btn"
                >
                  <FolderIcon />
                  Open ANBI-documenten
                  <ArrowUpRightIcon />
                </a>
                <p className={styles.cardHint}>
                  Opent de publieke Google Drive-map <em>ANBI Documenten</em> in een nieuw tabblad.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" aria-labelledby="periodieke-giften-heading">
          <div className="section-head">
            <p className="section-no">Fiscaal voordeel</p>
            <h2 id="periodieke-giften-heading" className="h2">
              periodieke <span className="lt">giften.</span>
            </h2>
          </div>

          <div className={styles.periodicCard}>
            <div className={styles.periodicText}>
              <p>
                Geef je structureel aan LIFEHOUSE Amsterdam? Met een schriftelijke{" "}
                <strong>schenkingsovereenkomst &lsquo;Periodieke gift in geld&rsquo;</strong> (voor
                minimaal 5 jaar) zijn giften zonder drempel volledig aftrekbaar van de
                inkomstenbelasting.
              </p>
              <p>
                Mail naar{" "}
                <a href={`mailto:${anbi.contactEmail}`}>{anbi.contactEmail}</a> om een overeenkomst
                aan te vragen, of lees eerst de actuele voorwaarden op de website van de
                Belastingdienst.
              </p>
            </div>
            <div className={styles.periodicActions}>
              <a href={anbi.periodicGiftMailto} className="btn">
                Vraag overeenkomst aan
              </a>
              <a
                href={anbi.belastingdienstPeriodicGiftUrl}
                target="_blank"
                rel="noopener"
                className="btn ghost"
              >
                Info Belastingdienst
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </>
  );
}
