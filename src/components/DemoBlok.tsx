import { Link } from "react-router-dom";
import { Punt, knopPrimairDonker } from "./ui";

/** Twee demo's naast elkaar, elk met een klein voorbeeld en één duidelijke knop. Alle gegevens zijn verzonnen. */
export function DemoBlok() {
  return (
    <section id="demos" className="scroll-mt-16 bg-zwart text-bot py-8 md:py-10">
      <div className="wrap">
        <div className="mb-6 max-w-[50rem]">
          <h2 className="text-section">
            Probeer het zelf<Punt />
          </h2>
          <p className="mt-3 text-lead text-grijs-licht leading-relaxed">Twee demo’s, meteen te gebruiken. Je hoeft geen account te maken.</p>
        </div>
        <div data-onthul-kinderen className="grid gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-xl border border-lijn-donker p-6 md:p-7">
            <h3 className="font-serif text-[2rem] font-normal leading-tight">Prijsindicatie-systeem</h3>
            <p className="mt-2 text-grijs-licht leading-relaxed">
              Niet wachten op een offerte, maar meteen een prijsindicatie op jouw website. De AI schat in wat er op de foto’s staat, de prijs komt uit jouw eigen tabel. Gemaakt voor ontruimers; voor soortgelijk werk bouwen we het ook.
            </p>
            <div className="my-5 rounded-xl bg-bot p-4 text-zwart" aria-hidden="true">
              <p className="text-sm text-grijs">Indicatie voor een hele woning, 28 m³</p>
              <p className="font-serif text-[2rem] leading-tight tabular-nums">€ 1.850 tot € 2.350</p>
              <div className="mt-2 h-1.5 rounded-full bg-mist">
                <div className="ml-[30%] h-full w-[40%] rounded-full bg-zwart" />
              </div>
            </div>
            <p className="mt-auto">
              <Link to="/demo-prijsindicatie" className={`${knopPrimairDonker} w-full sm:w-auto`}>
                Start de prijsdemo
              </Link>
            </p>
          </article>
          <article className="flex flex-col rounded-xl border border-lijn-donker p-6 md:p-7">
            <h3 className="font-serif text-[2rem] font-normal leading-tight">Email Responder</h3>
            <p className="mt-2 text-grijs-licht leading-relaxed">
              Kies je vak en het soort mail, en zie welk antwoord er klaarstaat. In het echt staat het in je eigen inbox. Jij leest het na en verstuurt.
            </p>
            <div className="my-5 rounded-xl bg-bot p-4 text-zwart" aria-hidden="true">
              <p className="text-sm text-grijs">Kunnen jullie morgen twee pallets naar Zwolle brengen?</p>
              <p className="mt-2 border-l-2 border-vermiljoen pl-3 leading-relaxed">Bedankt voor je bericht. Van welk adres naar welk adres gaat de rit, en hoe zwaar is de lading?</p>
            </div>
            <p className="mt-auto">
              <Link to="/demo-responder" className={`${knopPrimairDonker} w-full sm:w-auto`}>
                Start de e-maildemo
              </Link>
            </p>
          </article>
        </div>
        <p className="mt-4 text-sm text-grijs-licht">De namen en bedragen in de demo’s zijn verzonnen.</p>
      </div>
    </section>
  );
}
