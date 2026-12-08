import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Logo } from "./Logo";
import { PRODUCTEN } from "../lib/producten";
import { knopPrimair } from "./ui";

/** Waar elk product in het menu heen gaat: naar zijn eigen pagina, of naar zijn plek op Producten. */
const NAAR: Record<string, string> = {
  website: "/websites",
  vindbaarheid: "/vindbaarheid",
  prijsindicatie: "/prijsindicatie",
  email: "/producten#email-responder",
  reviews: "/producten#reviews",
};
const DEMOS = [
  { to: "/demo-prijsindicatie", label: "Demo prijsindicatie", uitleg: "Zoals je klant het op jouw site ziet" },
  { to: "/demo-responder", label: "Demo Email Responder", uitleg: "Een antwoord in jouw toon" },
];
/** Inloggen voor klanten: het dashboard op app.brantomicsai.nl. */
export const DASHBOARD_URL = "https://app.brantomicsai.nl/dashboard#/login";

function Slot() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" strokeLinecap="round" />
    </svg>
  );
}

const LINKS = [
  { to: "/over-ons", label: "Over ons" },
  { to: "/contact", label: "Contact" },
];

const linkStijl =
  "px-3 py-2 whitespace-nowrap text-base text-grijs transition-colors duration-200 hover:text-zwart " +
  "border-b border-transparent aria-[current=page]:text-zwart aria-[current=page]:border-vermiljoen";

const lijstStijl = "absolute left-0 top-[calc(100%+0.75rem)] rounded-xl border border-lijn bg-bot p-2 shadow-[0_24px_48px_-20px_color-mix(in_oklab,var(--color-zwart)_40%,transparent)]";
const kopStijl = (open: boolean, hier: boolean) =>
  `flex items-center gap-2 border-b px-3 py-2 transition-colors duration-200 hover:text-zwart ${open || hier ? "text-zwart" : "text-grijs"} ${hier ? "border-vermiljoen" : "border-transparent"}`;

function Pijl({ open }: { open: boolean }) {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [lijst, setLijst] = useState<"" | "producten" | "demos">("");
  const { pathname, hash } = useLocation();
  const vak = useRef<HTMLDivElement>(null);

  // Alles dicht bij elke paginawissel, met Escape en bij een klik ernaast.
  useEffect(() => {
    setOpen(false);
    setLijst("");
  }, [pathname, hash]);
  useEffect(() => {
    if (!open && !lijst) return;
    const toets = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setLijst("");
    };
    const klik = (e: MouseEvent) => {
      if (vak.current && !vak.current.contains(e.target as Node)) setLijst("");
    };
    window.addEventListener("keydown", toets);
    window.addEventListener("mousedown", klik);
    return () => {
      window.removeEventListener("keydown", toets);
      window.removeEventListener("mousedown", klik);
    };
  }, [open, lijst]);

  const opProduct = /^\/(producten|websites|vindbaarheid|prijsindicatie)/.test(pathname);
  const opDemo = /^\/demo-/.test(pathname);
  const sluit = () => {
    setOpen(false);
    setLijst("");
  };

  return (
    <header className="sticky top-0 z-30 bg-bot/90 backdrop-blur-lg text-zwart border-b border-lijn/70">
      <a href="#inhoud" className="absolute left-4 -top-16 z-40 rounded-full bg-zwart px-4 py-2 font-semibold text-bot focus:top-3">
        Naar de inhoud
      </a>
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Hoofdmenu">
        <Link to="/" aria-label="brantomicsAI, naar de homepagina" onClick={sluit} className="shrink-0">
          <Logo size="nav" />
        </Link>
        <div className="hidden lg:flex items-center gap-2">
          <div ref={vak} className="flex items-center gap-2">
            <div className="relative">
              <button type="button" aria-expanded={lijst === "producten"} aria-controls="producten-lijst" onClick={() => setLijst((v) => (v === "producten" ? "" : "producten"))} className={kopStijl(lijst === "producten", opProduct)}>
                Producten
                <Pijl open={lijst === "producten"} />
              </button>
              {lijst === "producten" && (
                <div id="producten-lijst" className={`${lijstStijl} w-[26rem]`}>
                  {PRODUCTEN.map((p) => (
                    <Link key={p.id} to={NAAR[p.id]} onClick={sluit} className="flex items-baseline justify-between gap-4 rounded-lg px-4 py-2.5 transition-colors duration-200 hover:bg-creme">
                      <span className="font-semibold">{p.naam}</span>
                      <span className="text-sm text-grijs">{p.straat}</span>
                    </Link>
                  ))}
                  <p className="mt-2 border-t border-lijn px-4 pt-3 pb-2 text-sm">
                    <Link to="/producten" onClick={sluit} className="font-semibold underline decoration-vermiljoen decoration-2 underline-offset-4">
                      Alle producten
                    </Link>
                  </p>
                </div>
              )}
            </div>
            <div className="relative">
              <button type="button" aria-expanded={lijst === "demos"} aria-controls="demo-lijst" onClick={() => setLijst((v) => (v === "demos" ? "" : "demos"))} className={kopStijl(lijst === "demos", opDemo)}>
                Demo’s
                <Pijl open={lijst === "demos"} />
              </button>
              {lijst === "demos" && (
                <div id="demo-lijst" className={`${lijstStijl} w-[21rem]`}>
                  {DEMOS.map((d) => (
                    <Link key={d.to} to={d.to} onClick={sluit} className="block rounded-lg px-4 py-2.5 transition-colors duration-200 hover:bg-creme">
                      <span className="block font-semibold">{d.label}</span>
                      <span className="block text-sm text-grijs">{d.uitleg}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkStijl}>
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2 max-lg:hidden">
          <a href={DASHBOARD_URL} className="flex items-center gap-2 px-3 py-2 whitespace-nowrap text-base text-grijs transition-colors duration-200 hover:text-zwart">
            <Slot />
            Inloggen
          </a>
          <Link to="/contact" className={knopPrimair}>
            Plan een gesprek
          </Link>
        </div>
        <button
          type="button"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          aria-expanded={open}
          aria-controls="mobiel-menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex size-12 flex-col items-center justify-center gap-1.5 rounded-full hover:bg-zwart/10 active:bg-zwart/15"
        >
          <span className={`block h-px w-6 bg-zwart transition-transform duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-zwart transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-zwart transition-transform duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>
      {open && (
        <div id="mobiel-menu" className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-lijn bg-bot">
          <div className="wrap py-4">
            <p className="text-sm font-semibold text-grijs">Producten</p>
            <ul className="mb-3 border-b border-lijn pb-3">
              {PRODUCTEN.map((p) => (
                <li key={p.id}>
                  <Link to={NAAR[p.id]} onClick={sluit} className="block py-2.5 text-lg">
                    {p.naam}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-sm font-semibold text-grijs">Demo’s</p>
            <ul className="mb-3 border-b border-lijn pb-3">
              {DEMOS.map((d) => (
                <li key={d.to}>
                  <Link to={d.to} onClick={sluit} className="block py-2.5 text-lg">
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul>
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} onClick={sluit} className="block py-2.5 text-lg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={DASHBOARD_URL} className="mt-3 flex items-center gap-2 border-t border-lijn pt-4 pb-2.5 text-lg">
              <Slot />
              Inloggen voor klanten
            </a>
            <Link to="/contact" onClick={sluit} className={`${knopPrimair} mt-3 w-full`}>
              Plan een gesprek
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
