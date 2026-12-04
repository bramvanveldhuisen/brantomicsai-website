import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout, PageHero } from "../components/Layout";
import { SEO } from "../components/SEO";
import { CheckItem, Punt, SectieKop, knopPrimair, knopPrimairDonker, knopSecundairDonker, tekstLink } from "../components/ui";

/** Vijf huisstijlen uit onze websitekit. De bedrijven in de voorbeelden zijn verzonnen. */
const STIJLEN = [
  { id: "warm", naam: "Warm", voor: "ontruimers en familiebedrijven" },
  { id: "stoer", naam: "Stoer", voor: "transport en verhuizing" },
  { id: "donker", naam: "Donker", voor: "klussen en afbouw" },
  { id: "rustig", naam: "Rustig", voor: "werk voor senioren" },
  { id: "fris", naam: "Fris", voor: "schoonmaak en hoveniers" },
];

const ZIT_ERIN = [
  "Foto’s van je eigen werk, ook voor en na",
  "De prijsindicatie bovenaan, of een tabel met richtprijzen",
  "Een eigen pagina voor elke dienst",
  "Bellen met één tik",
  "Goed te lezen voor Google, Bing en AI",
  "Geen enkele oude pagina die zomaar verdwijnt",
];

const STAPPEN = [
  { titel: "Jij stuurt foto’s en vertelt.", tekst: "Je krijgt een korte vragenlijst en een fotolijst. Foto’s van je telefoon zijn prima." },
  { titel: "Wij maken twee stijlen.", tekst: "Je ziet jouw eigen bedrijf in twee verschillende ontwerpen en kiest." },
  { titel: "Alles wordt gecontroleerd.", tekst: "Elke zin moet kloppen met wat jij hebt verteld. Elke pagina wordt bekeken op telefoon en computer." },
  { titel: "Pas na jouw akkoord online.", tekst: "Daarna houden we de site bij. Een wijziging geef je gewoon aan ons door." },
];

export function Websites() {
  const [gekozen, setGekozen] = useState(0);
  const stijl = STIJLEN[gekozen];
  return (
    <Layout>
      <SEO
        title="Website laten maken voor je bedrijf"
        description="Een mooie website met foto’s van je eigen werk en de prijsindicatie er meteen in. Kies uit vijf stijlen in de kleur van je logo. Pas online na jouw akkoord."
        path="/websites"
      />
      <PageHero
        title={
          <>
            Een etalage waar
            <br />
            mensen stilstaan<Punt />
          </>
        }
        subtitle="Een website voor bedrijven die met hun handen werken. Met echte foto’s, een duidelijke prijs en je telefoonnummer altijd in beeld."
      />

      <section className="wrap py-8 md:py-10">
        <SectieKop titel="Vijf stijlen, in jouw kleur" regel="Elke stijl kan met drie verschillende openingen. Zo ziet jouw site er anders uit dan die van een ander." />
        <div className="grid items-start gap-x-8 gap-y-5 lg:grid-cols-12">
          <figure data-kind="product" className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-lijn bg-creme">
              <img key={stijl.id} src={`/stijlen/${stijl.id}.webp`} alt={`Voorbeeld van een website in de stijl ${stijl.naam.toLowerCase()}`} width={1280} height={800} className="block w-full h-auto" />
            </div>
            <figcaption className="mt-2 text-sm text-grijs">Het bedrijf en de prijzen zijn verzonnen. Op jouw site staan je eigen foto’s en prijzen.</figcaption>
          </figure>
          <div role="group" aria-label="Kies een stijl" className="grid gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {STIJLEN.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === gekozen}
                onClick={() => setGekozen(i)}
                className={`min-h-12 rounded-xl border px-4 py-2 text-left transition-colors duration-300 ${i === gekozen ? "border-zwart bg-zwart text-bot" : "border-zilver text-zwart hover:border-zwart"}`}
              >
                <span className="block font-semibold">{s.naam}</span>
                <span className={`block text-sm ${i === gekozen ? "text-grijs-licht" : "text-grijs"}`}>Past bij {s.voor}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-1 text-sm text-grijs">
          Foto’s in de voorbeelden: DimiTalen (CC0), Basile Morin en Yelderberry, licentie{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.nl" target="_blank" rel="noopener" className="underline underline-offset-4">
            CC BY-SA 4.0
          </a>
          , via Wikimedia Commons, bijgesneden.
        </p>
      </section>

      <section className="bg-creme py-8 md:py-10">
        <div data-onthul-kinderen className="wrap grid lg:grid-cols-12 gap-x-8 gap-y-7 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-section mb-5">Wat erin zit</h2>
            <p className="text-lead text-grijs leading-relaxed max-w-[40ch]">
              De prijsindicatie kan er meteen in, zodat bezoekers zien wat het ongeveer kost.{" "}
              <Link to="/demo-prijsindicatie" className={tekstLink}>
                Bekijk de demo
              </Link>
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7 space-y-3 text-lead">
            {ZIT_ERIN.map((z) => (
              <CheckItem key={z}>{z}</CheckItem>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-zwart text-bot py-8 md:py-10">
        <div className="wrap">
          <SectieKop donker titel="Zo komt hij er" />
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
        <div data-onthul className="max-w-[58ch]">
          <h2 className="text-section mb-5">En daarna gevonden worden</h2>
          <p className="text-lead text-grijs leading-relaxed mb-7">Een mooie etalage in een stil steegje ziet niemand. Daarom werken we ook aan je plek in de straat.</p>
          <Link to="/vindbaarheid" className={knopPrimair}>
            Zo werkt vindbaarheid
          </Link>
        </div>
      </section>

      <section className="bg-zwart-2 text-bot">
        <div data-onthul className="wrap py-8 md:py-10">
          <h2 className="text-section mb-6">Benieuwd naar jouw site?</h2>
          <p className="text-lead text-grijs-licht leading-relaxed mb-8 max-w-[58ch]">In een vrijblijvend gesprek bekijken we wat je nu hebt en wat er beter kan.</p>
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
