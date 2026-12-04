import { Link } from "react-router-dom";
import { Layout, PageHero } from "../components/Layout";
import { SEO } from "../components/SEO";
import { Punt, knopPrimair, knopPrimairDonker, knopSecundair, knopSecundairDonker, tekstLink } from "../components/ui";

/** Elk product één rij. De volgorde is die van de winkelstraat op de homepage. */
const RIJEN: { id: string; naam: string; straat: string; tekst: string; links: { to: string; label: string; knop?: boolean }[] }[] = [
  {
    id: "website",
    naam: "Website",
    straat: "Je etalage",
    tekst: "Een mooie, snelle website met foto’s van je eigen werk. Je klant ziet meteen wat je doet en wat het ongeveer kost. Pas online na jouw akkoord.",
    links: [{ to: "/websites", label: "Bekijk de websites" }],
  },
  {
    id: "vindbaarheid",
    naam: "Vindbaarheid",
    straat: "Je plek in de straat",
    tekst: "We werken eraan dat mensen je vinden in Google, op de kaart en in AI zoals ChatGPT. Elke maand zie je eerlijk wat het oplevert.",
    links: [{ to: "/vindbaarheid", label: "Zo werkt vindbaarheid" }],
  },
  {
    id: "prijsindicatie",
    naam: "Prijsindicatie-systeem",
    straat: "Je prijskaartjes",
    tekst: "Je klant wil niet wachten op een offerte. Met één regel code staat het op je eigen website. Klanten maken foto’s per kamer, de AI schat in wat er staat en jouw eigen tarieven maken er een prijsindicatie van. Gemaakt voor ontruimers; voor transport- en praktijkbedrijven met soortgelijk werk bouwen we het ook.",
    links: [
      { to: "/demo-prijsindicatie", label: "Start de demo", knop: true },
      { to: "/prijsindicatie", label: "Zo werkt het" },
      { to: "/ontruiming", label: "Voor ontruimers" },
    ],
  },
  {
    id: "email-responder",
    naam: "Email Responder",
    straat: "Iemand achter de toonbank",
    tekst: "Voor elke klantmail staat een conceptantwoord klaar in je eigen inbox, in jouw toon. Jij leest het na en drukt op verzenden. Klachten en twijfelgevallen krijgen een label, zodat je ze meteen ziet. Je kunt de eerste week gratis proberen in je eigen inbox.",
    links: [{ to: "/demo-responder", label: "Start de demo", knop: true }],
  },
  {
    id: "reviews",
    naam: "Review-opvolging",
    straat: "Klanten die over je praten",
    tekst: "Na een afgeronde klus krijgt je klant een nette vraag om een review. Op nieuwe reviews staat een conceptantwoord klaar dat jij goedkeurt.",
    links: [{ to: "/contact", label: "Plan een gesprek" }],
  },
];

export function Producten() {
  return (
    <Layout>
      <SEO
        title="Producten"
        description="Vijf producten voor transport- en praktijkbedrijven: een website, vindbaarheid, het prijsindicatie-systeem, de Email Responder en review-opvolging."
        path="/producten"
      />
      <PageHero
        title={
          <>
            Vijf producten<Punt />
          </>
        }
        subtitle="Voor transport- en praktijkbedrijven. Van een mooie etalage op internet tot een antwoord in je inbox. Ze werken los, en samen nog beter."
      />

      <section className="wrap py-6 md:py-8">
        <nav aria-label="Ga naar een product" className="mb-6 flex flex-wrap gap-2">
          {RIJEN.map((r) => (
            <a key={r.id} href={`#${r.id}`} className="inline-flex min-h-11 items-center rounded-full border border-zilver px-4 text-sm font-semibold transition-colors duration-200 hover:border-zwart">
              {r.naam}
            </a>
          ))}
        </nav>
        <div className="border-b border-lijn">
          {RIJEN.map((r) => (
            <article key={r.id} id={r.id} className="scroll-mt-20 grid gap-x-8 gap-y-3 border-t border-lijn py-7 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="font-serif text-[clamp(2rem,1.2vw+1.4rem,2.5rem)] font-normal leading-tight">{r.naam}</h2>
                <p className="text-sm text-grijs">{r.straat}</p>
              </div>
              <p className="text-grijs leading-relaxed md:col-span-5">{r.tekst}</p>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 md:col-span-3 md:flex-col md:items-end">
                {r.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={l.knop ? knopPrimair : `${tekstLink} inline-block py-1`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6">
          <Link to="/" className={knopSecundair}>
            Bekijk ze in de winkelstraat
          </Link>
        </p>
      </section>

      <section className="bg-zwart-2 text-bot">
        <div className="wrap flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-section">Welke past bij jou?</h2>
            <p className="mt-2 text-grijs-licht">Plan een vrijblijvend gesprek. We kijken samen wat het meeste oplevert.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className={knopPrimairDonker}>
              Plan een gesprek
            </Link>
            <a href="tel:+31643122575" className={knopSecundairDonker}>
              Bel Tom: 06-43122575
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
