import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { SEO } from "../components/SEO";
import { FotoVak, Punt, SectieKop, knopPrimair, knopSecundair, tekstLink } from "../components/ui";
import { Winkelstraat } from "../components/Winkelstraat";
import { PRODUCTEN } from "../lib/producten";
import { DemoBlok } from "../components/DemoBlok";
import { HeroRaster } from "../components/HeroRaster";
import { Veeg } from "../components/Beweging";

const PIJNEN = [
  { titel: "Klanten mailen terwijl jij aan het werk bent.", tekst: "Wie pas ’s avonds antwoordt, merkt soms dat de klant al bij een ander zit." },
  { titel: "Je gaat langs voor een prijs, en het wordt niets.", tekst: "Voor een prijs moet je eerst gaan kijken. Een deel van die afspraken levert geen klus op." },
  { titel: "De eerste vraag is altijd: wat kost het?", tekst: "Klanten willen een bedrag weten voordat ze bellen. Zonder bedrag vragen ze eerst bij een ander." },
  { titel: "Je bent goed, maar niemand vindt je.", tekst: "Concurrenten staan vooraan in de straat. Jouw site en reviews zijn al een tijd niet bijgewerkt." },
];

const ROUTE = [
  { titel: "Kennismaken.", tekst: "We kijken samen waar je tijd verliest of klanten misloopt. Vrijblijvend, aan tafel of via een videogesprek." },
  { titel: "Voorstel.", tekst: "Je krijgt een voorstel met het product dat past en wat het kost. Zonder kleine lettertjes." },
  { titel: "Inrichten.", tekst: "We richten alles voor je in. Jij hoeft niets te installeren of uit te zoeken." },
  { titel: "Bijhouden.", tekst: "We houden het bij en laten je zien wat er gebeurt. Jij kiest wat automatisch mag en wat eerst langs jou gaat. Wat geld kost, keur jij altijd eerst goed." },
];

const FOTOS = [
  { src: "/fotos/handdruk.webp", alt: "Twee mensen geven elkaar lachend een hand", positie: "object-[50%_35%]" },
  { src: "/fotos/tom-en-bram.webp", alt: "Tom Vaessen en Bram van Veldhuisen in zwarte shirts voor een donkere houten wand", positie: "object-[50%_35%]" },
  { src: "/fotos/aan-het-werk.webp", alt: "Bram werkt achter zijn laptop aan een lichte houten tafel", positie: "object-[50%_85%]" },
];

const TEAM = [
  { naam: "Tom Vaessen", rol: "Sales en klantcontact", foto: "/portretten/tom.jpg", contact: { href: "tel:+31643122575", label: "06-43122575" } },
  { naam: "Bram van Veldhuisen", rol: "Techniek", foto: "/portretten/bram.jpg", contact: { href: "mailto:info@brantomicsai.nl", label: "info@brantomicsai.nl" } },
];

export function Home() {
  return (
    <Layout>
      <SEO
        title="AI voor transport- en praktijkbedrijven"
        description="Voor transport- en praktijkbedrijven: een website, betere vindbaarheid, een prijsindicatie-systeem, de Email Responder en review-opvolging van Brantomics AI."
        path="/"
      />

      {/* HERO: groot, ivoor, één woord dat scherp wordt, met het bewegende raster erachter */}
      <section className="relative overflow-hidden bg-bot text-zwart">
        <div className="pointer-events-none absolute top-2 right-0 w-[min(84vw,28rem)] opacity-80 md:right-[-4%] md:top-4 md:w-[min(52vw,36rem)] md:opacity-100 xl:right-[4%]">
          <div className="pointer-events-auto">
            <HeroRaster />
          </div>
        </div>
        <div className="wrap pointer-events-none relative flex flex-col justify-end min-h-[min(calc(100dvh-4rem),33rem)] pt-10 pb-8">
          <h1 className="text-poster max-w-[17ch]">
            Minder regelwerk. Meer{" "}
            <span className="vervaagd">
              tijd
              <span className="text-vermiljoen">.</span>
            </span>
          </h1>
          <div className="pointer-events-auto mt-8 max-w-[40rem]">
            <p data-onthul data-vertraging="200" className="text-lead text-grijs leading-relaxed">
              Voor transport- en praktijkbedrijven die liever aan het werk zijn. Wij zorgen dat klanten je vinden, meteen een prijsindicatie
              krijgen en snel antwoord hebben.
            </p>
            <div data-onthul data-vertraging="280" className="mt-7 flex flex-wrap gap-3">
              <Link to="/contact" className={knopPrimair}>
                Plan een gesprek
              </Link>
              <a href="#demos" className={knopSecundair}>
                Probeer de demo’s
              </a>
            </div>
          </div>
        </div>
        <Veeg />
      </section>

      {/* DE WINKELSTRAAT: in één beeld wat we doen */}
      <section className="wrap py-8 md:py-10">
        <SectieKop
          titel="Het internet is één grote winkelstraat"
          regel="Iedereen loopt er langs, maar de meeste winkels vallen niet op. Wij zorgen dat jij het mooiste plekje krijgt: een mooie etalage, duidelijke prijzen en altijd iemand achter de toonbank."
        />
        <div data-onthul>
          <Winkelstraat />
        </div>
        <p className="mt-6 max-w-[62ch] text-sm text-grijs leading-relaxed">
          Een vaste plek bovenaan in Google kan niemand beloven, wij ook niet. We doen het werk dat meetelt en laten je elke maand zien wat het oplevert.
        </p>
      </section>

      {/* DE DEMO'S */}
      <DemoBlok />

      {/* DE PRODUCTEN: één lijst */}
      <section className="bg-creme py-8 md:py-10">
        <div className="wrap">
          <SectieKop titel="Onze producten" regel="Vijf vaste producten, ingericht op hoe jouw bedrijf werkt." />
          <ul className="border-b border-lijn">
            {PRODUCTEN.map((p) => (
              <li key={p.id} className="grid items-baseline gap-x-8 gap-y-1 border-t border-lijn py-4 md:grid-cols-12">
                <h3 className="font-serif text-[1.75rem] font-normal leading-tight md:col-span-3">{p.naam}</h3>
                <p className="text-grijs leading-relaxed md:col-span-6">{p.kort}</p>
                <p className="md:col-span-3 md:text-right">
                  <Link to={p.link.to} className={`${tekstLink} inline-block py-1`}>
                    {p.link.label}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HERKEN JE DIT */}
      <section className="wrap py-8 md:py-10">
        <div>
          <SectieKop titel="Herken je dit?" />
          <ol data-onthul-kinderen className="grid md:grid-cols-2 gap-x-10 gap-y-7">
            {PIJNEN.map((p, i) => (
              <li key={p.titel} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4">
                <span className="font-serif text-[3rem] leading-none text-zilver-donker tabular-nums" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-title mb-2">{p.titel}</h3>
                  <p className="text-grijs leading-relaxed max-w-[46ch]">{p.tekst}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DE ROUTE */}
      <section className="bg-creme py-8 md:py-10">
        <div className="wrap">
        <SectieKop titel={<>Wij bouwen de AI die het overneemt<Punt /></>} regel="Van gesprek naar werkende AI, persoonlijk ingericht door ons eigen team." />
        <ol className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {ROUTE.map((r, i) => (
            <li key={r.titel} className="border-t border-zilver pt-4">
              <span className="mb-1 block text-sm text-groen-mid tabular-nums">0{i + 1}</span>
              <h3 className="mb-2 font-serif text-[1.75rem] font-normal leading-tight">{r.titel}</h3>
              <p className="text-grijs leading-relaxed">{r.tekst}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
          {FOTOS.map((f) => (
            <FotoVak key={f.src} wat={f.alt} src={f.src} alt={f.alt} positie={f.positie} className="aspect-square sm:aspect-[3/2]" />
          ))}
        </div>
        </div>
      </section>

      {/* CONTACT: de oprichters zelf */}
      <section className="wrap py-8 md:py-10">
        <div data-onthul-kinderen className="grid lg:grid-cols-12 gap-x-8 gap-y-7 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-section mb-6">Plan een gesprek</h2>
            <p className="text-lead text-grijs leading-relaxed mb-8 max-w-[44ch]">
              Elk traject begint met een gesprek over waar je tijd verliest of klanten misloopt. Dat
              eerste gesprek is gratis en vrijblijvend.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className={knopPrimair}>
                Plan een gesprek
              </Link>
              <Link to="/over-ons" className={knopSecundair}>
                Over ons
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 grid gap-4">
            {TEAM.map((p) => (
              <div key={p.naam} className="flex items-center gap-5 rounded-xl bg-creme p-5">
                <img src={p.foto} alt={p.naam} width={800} height={1200} loading="lazy" className="size-16 shrink-0 rounded-full object-cover object-top" />
                <div className="min-w-0">
                  <h3 className="text-title">{p.naam}</h3>
                  <p className="text-grijs">{p.rol}</p>
                  <a href={p.contact.href} className={`${tekstLink} inline-block mt-1`}>
                    {p.contact.label}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
