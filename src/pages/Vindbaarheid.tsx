import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout, PageHero } from "../components/Layout";
import { SEO } from "../components/SEO";
import { ALLES_AAN, Tekening } from "../components/Winkelstraat";
import { Punt, SectieKop, knopPrimairDonker, knopSecundairDonker, tekstLink } from "../components/ui";

/** Geen beloofde plekken, cijfers of klanten: die zijn er nog niet. */
const PLEKKEN = [
  { titel: "Google", tekst: "Pagina’s die antwoord geven op wat mensen zoeken, en een site die Google goed kan lezen." },
  { titel: "De kaart", tekst: "Je Google-profiel, Apple Maps en Bing Places: de juiste gegevens, foto’s en diensten." },
  { titel: "AI zoals ChatGPT", tekst: "Duidelijke feiten en antwoorden, zodat AI je kan lezen en begrijpen." },
  { titel: "Reviews", tekst: "Een vast moment om erom te vragen, en een net antwoord op elke review." },
  { titel: "Andere websites", tekst: "Vermeldingen in gidsen en bij bedrijven waar je echt mee werkt." },
  { titel: "Je eigen klussen", tekst: "Van een echte klus maken we een pagina met foto’s en de plaats erbij." },
];

const STAPPEN = [
  { titel: "Eerst meten.", tekst: "We leggen vast hoeveel aanvragen, telefoontjes en bezoekers je nu krijgt. Zonder beginpunt weet niemand of het werkt." },
  { titel: "Uitzoeken.", tekst: "Waar zoeken jouw klanten op? Wat doen concurrenten beter? Wat houdt bezoekers tegen?" },
  { titel: "Doen.", tekst: "Elke maand het werk dat het meeste helpt. Alles wordt gecontroleerd voordat het online gaat, en jij beslist." },
  { titel: "Laten zien.", tekst: "Elke maand zie je de cijfers naast het beginpunt. Ook als het tegenvalt." },
];

/** Vragen en antwoorden (P4, SEO december 2026). Bewust zonder FAQ-schema en zonder vraag over prijzen. */
const VRAGEN: { vraag: string; antwoord: ReactNode }[] = [
  { vraag: "Wat is gevonden worden in AI-zoekmachines?", antwoord: "Gevonden worden in AI-zoekmachines betekent dat AI zoals ChatGPT jouw bedrijf noemt als iemand een vraag stelt. Duidelijke feiten over wie je bent, wat je doet en waar je werkt, op je site en in je profielen, maken dat makkelijker." },
  { vraag: "Moet ik nog aan SEO doen nu er ChatGPT is?", antwoord: "Ja. Mensen zoeken nog steeds in Google en op de kaart. Voor AI geldt hetzelfde werk: een site die goed te lezen is en gegevens die overal kloppen. Daarom werken we aan Google, de kaart en AI-zoekmachines tegelijk." },
  { vraag: "Wat doen jullie elke maand?", antwoord: "We meten hoeveel aanvragen, telefoontjes en bezoekers je krijgt. We zoeken uit wat ontbreekt, doen dat werk en laten je zien wat er is veranderd. Alleen aanvragen, telefoontjes en bezoekers tellen als resultaat." },
  { vraag: "Beloven jullie een plek in Google?", antwoord: "Nee. Een vaste plek bovenaan in Google kan niemand beloven, wij ook niet. Wat we wel doen: uitzoeken wat ontbreekt, dat werk doen, elke maand meten en eerlijke cijfers laten zien." },
  { vraag: "Voor welke bedrijven werken jullie?", antwoord: <>Voor MKB-bedrijven in heel Nederland. Voor ontruimers hebben we een eigen pagina: <Link to="/ontruiming" className={tekstLink}>software voor ontruimingsbedrijven</Link>.</> },
  { vraag: "Ik heb nog geen goede site. Wat nu?", antwoord: <>Dan beginnen we daar. Bij Brantomics AI kun je een <Link to="/websites" className={tekstLink}>website laten maken</Link> met foto’s van je eigen werk. Hij gaat pas online na jouw akkoord.</> },
];

const NIET = ["Een plek bovenaan beloven", "Nepreviews of gekochte links", "Tientallen bijna gelijke pagina’s per plaats", "Teksten verzinnen over werk dat je niet doet"];

export function Vindbaarheid() {
  return (
    <Layout>
      <SEO
        title="Beter gevonden in Google en AI"
        description="Beter gevonden in Google, op de kaart en in AI-zoekmachines zoals ChatGPT. Elke maand meten we eerlijk wat het oplevert. Geen beloofde plek."
        path="/vindbaarheid"
      />
      <PageHero
        title={
          <>
            Sta waar je klanten
            <br />
            langslopen<Punt />
          </>
        }
        subtitle="Het internet is één grote winkelstraat. Wij zorgen dat jij er het mooiste plekje krijgt dat erin zit, en dat mensen graag bij je binnenstappen."
      />

      <section className="wrap py-8 md:py-10">
        <div className="grid gap-6 md:grid-cols-2">
          <figure>
            <div className="overflow-hidden rounded-xl">
              <Tekening aan={{ ...ALLES_AAN, vindbaarheid: false, reviews: false }} />
            </div>
            <figcaption className="mt-2 text-grijs">Zonder vindbaarheid: een mooie winkel, maar niemand loopt erlangs.</figcaption>
          </figure>
          <figure>
            <div className="overflow-hidden rounded-xl">
              <Tekening aan={ALLES_AAN} />
            </div>
            <figcaption className="mt-2 text-grijs">Met vindbaarheid: mensen weten de weg en stappen binnen.</figcaption>
          </figure>
        </div>
        <p className="mt-5 max-w-[62ch] text-grijs leading-relaxed">
          Een vaste plek bovenaan in Google kan niemand beloven, wij ook niet. Wat we wel doen: het werk dat bewezen meetelt, elke maand meten en eerlijk laten zien wat het oplevert.
        </p>
      </section>

      <section className="bg-creme py-8 md:py-10">
        <div className="wrap">
          <SectieKop titel="Waar we aan werken" regel="Mensen zoeken niet alleen in Google. Daarom kijken we naar de hele straat." />
          <div data-onthul-kinderen className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-7">
            {PLEKKEN.map((p) => (
              <article key={p.titel} className="border-t border-zilver pt-5">
                <h3 className="font-serif text-[1.75rem] font-normal leading-tight mb-2">{p.titel}</h3>
                <p className="text-grijs leading-relaxed">{p.tekst}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zwart text-bot py-8 md:py-10">
        <div className="wrap">
          <SectieKop donker titel="Zo gaat het" regel="Alleen aanvragen, telefoontjes en bezoekers tellen als resultaat. Een hogere plek is mooi, maar daar betaal je geen rekeningen mee." />
          <ol data-onthul-kinderen className="grid md:grid-cols-2 gap-x-10 gap-y-7">
            {STAPPEN.map((s, i) => (
              <li key={s.titel} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-5">
                <span className="font-serif text-[3rem] leading-none text-zilver tabular-nums" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-title mb-2">{s.titel}</h3>
                  <p className="text-grijs-licht leading-relaxed max-w-[46ch]">{s.tekst}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-8 md:py-10">
        <div data-onthul-kinderen className="grid lg:grid-cols-12 gap-x-8 gap-y-7 items-start">
          <div className="lg:col-span-6">
            <h2 className="text-section mb-5">Wat we nooit doen</h2>
            <ul className="space-y-3 text-lead">
              {NIET.map((n) => (
                <li key={n} className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="font-semibold text-vermiljoen">
                    ✕
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 rounded-xl bg-creme p-8">
            <h2 className="text-display-s mb-4">Heb je nog geen goede site?</h2>
            <p className="text-lead text-grijs leading-relaxed mb-6">Een mooie plek helpt pas echt als de etalage klopt. We bouwen ook websites, met de prijsindicatie er meteen in.</p>
            <Link to="/websites" className={tekstLink}>
              Bekijk de websites
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-creme py-8 md:py-10">
        <div className="wrap grid lg:grid-cols-12 gap-x-8 gap-y-7">
          <h2 data-onthul className="lg:col-span-5 text-section">Vragen en antwoorden</h2>
          <div data-onthul-kinderen className="lg:col-span-7 border-b border-lijn">
            {VRAGEN.map((v) => (
              <details key={v.vraag} className="group border-t border-lijn">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-title font-semibold transition-colors duration-200 hover:text-groen-mid [&::-webkit-details-marker]:hidden">
                  {v.vraag}
                  <span className="relative size-4 shrink-0" aria-hidden="true">
                    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-vermiljoen" />
                    <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-vermiljoen transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="pb-6 text-lead text-grijs leading-relaxed max-w-[56ch]">{v.antwoord}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-8 md:py-10">
        <div data-onthul className="max-w-[62ch]">
          <h2 className="text-section mb-5">Wie zijn wij</h2>
          <p className="text-lead text-grijs leading-relaxed">
            Brantomics AI VOF is opgericht door Bram van Veldhuisen en Tom Vaessen. Het bedrijf zit in Maarn en staat bij de Kamer van Koophandel onder nummer 42032331. Btw-nummer: NL869394964B01. Brantomics AI bestaat sinds 2026. Meer over ons staat op{" "}
            <Link to="/over-ons" className={tekstLink}>Over ons</Link>. Vragen? Bel <a href="tel:+31643122575" className={tekstLink}>06-43122575</a> of mail{" "}
            <a href="mailto:info@brantomicsai.nl" className={tekstLink}>info@brantomicsai.nl</a>.
          </p>
        </div>
      </section>

      <section className="bg-zwart-2 text-bot">
        <div data-onthul className="wrap py-8 md:py-10">
          <h2 className="text-section mb-6">Waar sta jij nu in de straat?</h2>
          <p className="text-lead text-grijs-licht leading-relaxed mb-8 max-w-[58ch]">We kijken in een vrijblijvend gesprek samen hoe makkelijk je nu te vinden bent.</p>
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
