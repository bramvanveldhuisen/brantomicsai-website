import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { SEO } from "../components/SEO";
import { DemoKop } from "../components/DemoKeuze";
import { Punt, knopPrimair, knopPrimairDonker, knopSecundair, knopSecundairDonker, tekstLink } from "../components/ui";

/**
 * Demo van de prijsindicatie. Er draait hier geen echte AI en er wordt niets verstuurd:
 * foto’s blijven in de browser, het volume en de Kadastergegevens zijn nagebootst.
 * Alleen de controle op te donkere foto’s en de berekening uit de tabel zijn echt.
 * Elke ruimte heeft een nagebootst aandeel in het volume. Alleen ruimtes met foto’s tellen mee in de prijs.
 */

type Gegevens = { naam: string; email: string; telefoon: string; postcode: string; huisnummer: string };

const SITUATIES = [
  { id: "heel", naam: "Hele woning", factor: 1 },
  { id: "deel", naam: "Deel van de woning", factor: 0.5 },
  { id: "kelder", naam: "Kelder of zolder", factor: 0.3 },
  { id: "spoed", naam: "Spoed", factor: 1 },
];
const WONINGEN = [
  { id: "app", naam: "Appartement", m3: 24 },
  { id: "rij", naam: "Rijtjeswoning", m3: 36 },
  { id: "gezin", naam: "Eengezinswoning", m3: 44 },
  { id: "vrij", naam: "Vrijstaand", m3: 58 },
  { id: "senior", naam: "Seniorenkamer", m3: 10 },
];
const GROOTTES = [
  { id: "klein", naam: "Klein", uitleg: "1 tot 2 kamers", factor: 0.7 },
  { id: "midden", naam: "Gemiddeld", uitleg: "3 kamers", factor: 1 },
  { id: "groot", naam: "Groot", uitleg: "4 of meer kamers", factor: 1.35 },
  { id: "weet", naam: "Weet ik niet", uitleg: "een schatting is goed", factor: 1.1 },
];
/** Ruimtes per keuze, met hun aandeel in het volume van de hele woning (samen 1). */
const RUIMTES: Record<string, [naam: string, deel: number][]> = {
  woning: [["Woonkamer", 0.35], ["Slaapkamer", 0.25], ["Keuken", 0.15], ["Zolder of berging", 0.25]],
  opslag: [["Zolder", 0.4], ["Kelder of berging", 0.6]],
  senior: [["Kamer", 0.8], ["Badkamer en kast", 0.2]],
};
const ruimtesVoor = (situatie: string, woning: string) => RUIMTES[situatie === "kelder" ? "opslag" : woning === "senior" ? "senior" : "woning"];
/**
 * Tweede manier: zelf tellen. Zelfde voorwerpen en m³ per stuk als in de echte app
 * (brantomics-app/bron/lib/inventaris.mjs). De bovenkant ligt 20% hoger voor wat mensen vergeten.
 */
type Voorwerp = [id: string, naam: string, m3: number];
const CATEGORIEEN: { id: string; naam: string; items: Voorwerp[] }[] = [
  { id: "woonkamer", naam: "Woonkamer", items: [["bank3", "Bank, 3-zits of hoekbank", 2], ["bank2", "Bank, 2-zits", 1.5], ["fauteuil", "Fauteuil", 0.8], ["salontafel", "Salontafel", 0.4], ["tvmeubel", "Tv-meubel", 0.6], ["tv", "Televisie", 0.2], ["kast_hoog", "Boekenkast of vitrinekast", 1.2], ["dressoir", "Dressoir", 1], ["eettafel", "Eettafel", 0.8], ["stoel", "Stoel", 0.2], ["kleed", "Vloerkleed", 0.1], ["lamp", "Staande lamp", 0.1], ["plant", "Grote plant", 0.1]] },
  { id: "keuken", naam: "Keuken", items: [["koelkast", "Koelkast of vriezer", 0.8], ["witgoed", "Wasmachine, droger of fornuis", 0.6], ["keukentafel", "Keukentafel", 0.6], ["keukenstoel", "Keukenstoel", 0.2], ["apparaat", "Magnetron of klein apparaat", 0.1], ["doos_keuken", "Doos met servies of pannen", 0.1]] },
  { id: "slaapkamers", naam: "Slaapkamers", items: [["bed2", "Tweepersoonsbed", 2.5], ["bed1", "Eenpersoonsbed", 1.2], ["kinderbed", "Kinderbed of babybed", 0.8], ["matras", "Losse matras", 0.5], ["kast3", "Kledingkast, 3 deuren of meer", 2.2], ["kast2", "Kledingkast, 2 deuren", 1.5], ["ladekast", "Ladekast", 0.6], ["nachtkastje", "Nachtkastje", 0.2], ["bureau", "Bureau", 0.8], ["bureaustoel", "Bureaustoel", 0.3]] },
  { id: "opslag", naam: "Zolder, kelder en berging", items: [["rek", "Stellingkast of rek", 0.8], ["kast_oud", "Oude kast", 1.2], ["koffer", "Koffer of kist", 0.3], ["kerst", "Kerstboom en versiering", 0.3], ["speelgoed", "Kinderwagen of groot speelgoed", 0.4]] },
  { id: "buiten", naam: "Schuur, garage en tuin", items: [["fiets", "Fiets", 0.6], ["tuinset", "Tuintafel met stoelen", 1], ["ligstoel", "Ligstoel of parasol", 0.3], ["bbq", "Barbecue", 0.4], ["maaier", "Grasmaaier", 0.4], ["gereedschap", "Werkbank of gereedschapskast", 0.6]] },
  { id: "overig", naam: "Dozen en losse spullen", items: [["doos", "Verhuisdoos of volle vuilniszak", 0.1], ["schilderij", "Schilderij of grote spiegel", 0.1], ["piano", "Piano of orgel", 1.5], ["los", "Hoop losse spullen, ongeveer een kuub", 1]] },
];
const M3 = Object.fromEntries(CATEGORIEEN.flatMap((c) => c.items.map(([id, , m3]) => [id, m3])));
/** Een gemiddelde inboedel als startpunt, per woning uit de demo. */
const GEMIDDELD: Record<string, Record<string, number>> = {
  app: { bank3: 1, fauteuil: 1, salontafel: 1, tvmeubel: 1, tv: 1, kast_hoog: 1, eettafel: 1, stoel: 4, kleed: 1, lamp: 1, koelkast: 1, witgoed: 1, apparaat: 2, doos_keuken: 4, bed2: 1, bed1: 1, kast3: 1, kast2: 1, ladekast: 1, nachtkastje: 2, bureau: 1, bureaustoel: 1, koffer: 2, fiets: 1, doos: 15, schilderij: 4 },
  rij: { bank3: 1, fauteuil: 2, salontafel: 1, tvmeubel: 1, tv: 1, kast_hoog: 2, dressoir: 1, eettafel: 1, stoel: 6, kleed: 2, lamp: 2, plant: 2, koelkast: 2, witgoed: 2, keukentafel: 1, keukenstoel: 2, apparaat: 3, doos_keuken: 6, bed2: 1, bed1: 2, kast3: 1, kast2: 2, ladekast: 2, nachtkastje: 3, bureau: 1, bureaustoel: 1, rek: 2, kast_oud: 1, koffer: 3, kerst: 1, fiets: 2, tuinset: 1, ligstoel: 2, bbq: 1, maaier: 1, gereedschap: 1, doos: 30, schilderij: 6, los: 1 },
  gezin: { bank3: 1, bank2: 1, fauteuil: 2, salontafel: 1, tvmeubel: 1, tv: 2, kast_hoog: 2, dressoir: 1, eettafel: 1, stoel: 6, kleed: 2, lamp: 2, plant: 3, koelkast: 2, witgoed: 3, keukentafel: 1, keukenstoel: 2, apparaat: 3, doos_keuken: 8, bed2: 2, bed1: 2, kast3: 2, kast2: 2, ladekast: 2, nachtkastje: 4, bureau: 1, bureaustoel: 1, rek: 3, kast_oud: 1, koffer: 3, kerst: 1, speelgoed: 1, fiets: 3, tuinset: 1, ligstoel: 2, bbq: 1, maaier: 1, gereedschap: 1, doos: 40, schilderij: 8, los: 2 },
  vrij: { bank3: 1, bank2: 1, fauteuil: 3, salontafel: 1, tvmeubel: 1, tv: 2, kast_hoog: 3, dressoir: 1, eettafel: 1, stoel: 8, kleed: 3, lamp: 3, plant: 4, koelkast: 2, witgoed: 3, keukentafel: 1, keukenstoel: 4, apparaat: 4, doos_keuken: 10, bed2: 2, bed1: 2, kast3: 2, kast2: 3, ladekast: 3, nachtkastje: 4, bureau: 2, bureaustoel: 2, rek: 4, kast_oud: 2, koffer: 4, kerst: 1, speelgoed: 1, fiets: 3, tuinset: 2, ligstoel: 3, bbq: 1, maaier: 1, gereedschap: 2, doos: 50, schilderij: 10, los: 3 },
  senior: { fauteuil: 1, salontafel: 1, tvmeubel: 1, tv: 1, kast_hoog: 1, stoel: 2, lamp: 1, apparaat: 1, bed1: 1, kast2: 1, nachtkastje: 1, doos: 8, schilderij: 3 },
  opslag: { rek: 2, kast_oud: 1, koffer: 3, kerst: 1, fiets: 2, gereedschap: 1, doos: 20, los: 1 },
};
const TEL_MARGE = 0.2;
const kommaM3 = (x: number) => (Math.round(x * 10) / 10).toLocaleString("nl-NL");
/** Eigen maat per voorwerp, zoals in de echte app: klein (0,6×), groot (1,5×) of precies in cm. */
type Maat = "klein" | "groot" | [number, number, number];
const MAAT_FACTOR = { klein: 0.6, groot: 1.5 };
function m3PerStuk(id: string, maat?: Maat) {
  const basis = M3[id] ?? 0;
  if (maat === "klein" || maat === "groot") return Math.round(basis * MAAT_FACTOR[maat] * 100) / 100;
  if (Array.isArray(maat)) return Math.min(10, Math.max(0.01, Math.round((maat[0] * maat[1] * maat[2]) / 10_000) / 100));
  return basis;
}
const maatNaam = (m: Maat) => (Array.isArray(m) ? `${m.join(" × ")} cm` : m);
/** Iets anders toevoegen: een voorwerp dat niet in de lijst staat, met een naam en een grootte (zoals in de echte app). */
type EigenMaat = "klein" | "middel" | "groot" | "heelgroot" | [number, number, number];
type Eigen = { cat: string; naam: string; n: number; maat: EigenMaat };
const EIGEN_MATEN = [["klein", "Klein", 0.2, "zoals een stoel"], ["middel", "Middel", 0.5, "zoals een ladekast"], ["groot", "Groot", 1, "zoals een dressoir"], ["heelgroot", "Heel groot", 2, "zoals een bank"]] as const;
function m3Eigen(maat: EigenMaat) {
  if (Array.isArray(maat)) return Math.min(10, Math.max(0.01, Math.round((maat[0] * maat[1] * maat[2]) / 10_000) / 100));
  return EIGEN_MATEN.find((x) => x[0] === maat)?.[2] ?? 0;
}
const eigenMaatNaam = (m: EigenMaat) => (Array.isArray(m) ? `${m.join(" × ")} cm` : (EIGEN_MATEN.find((x) => x[0] === m)?.[1] ?? "").toLowerCase());

/** Voorbeeldtarieven van een ontruimer. */
const tarieven = { perM3: 75, minimum: 450, spoed: 15, afronden: 50 };
const LEEG: Gegevens = { naam: "", email: "", telefoon: "", postcode: "", huisnummer: "" };

const veld =
  "mt-2 block w-full min-h-12 rounded-lg border border-rand bg-white px-4 text-base font-normal text-zwart placeholder:text-grijs " +
  "transition-[border-color] duration-200 hover:border-zwart";
const euro = (n: number) => `€ ${Math.round(n).toLocaleString("nl-NL")}`;
const naamVan = (lijst: { id: string; naam: string }[], id: string) => lijst.find((x) => x.id === id)?.naam ?? "";

/** Gemiddelde helderheid van een foto (0 tot 255), gemeten in de browser. */
function helderheid(url: string) {
  return new Promise<number>((klaar) => {
    const beeld = new Image();
    beeld.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 32;
      const ctx = canvas.getContext("2d");
      if (!ctx) return klaar(255);
      ctx.drawImage(beeld, 0, 0, 32, 32);
      const { data } = ctx.getImageData(0, 0, 32, 32);
      let som = 0;
      for (let i = 0; i < data.length; i += 4) som += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      klaar(som / (data.length / 4));
    };
    beeld.onerror = () => klaar(255);
    beeld.src = url;
  });
}

function Keuzes({ opties, gekozen, kies }: { opties: { id: string; naam: string; uitleg?: string }[]; gekozen: string; kies: (id: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
      {opties.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={gekozen === o.id}
          onClick={() => kies(o.id)}
          className="flex min-h-28 flex-col items-center justify-center rounded-xl border border-rand bg-white px-3 py-4 text-center text-lg font-semibold text-zwart transition-colors duration-200 hover:border-zwart active:translate-y-px aria-pressed:border-zwart aria-pressed:bg-zwart aria-pressed:text-bot"
        >
          {o.naam}
          {o.uitleg && <span className="mt-1 text-sm font-normal opacity-80">{o.uitleg}</span>}
        </button>
      ))}
    </div>
  );
}

export function DemoPrijsindicatie() {
  const [stap, setStap] = useState(1);
  const [woningScherm, setWoningScherm] = useState<"soort" | "grootte">("soort");
  const [situatie, setSituatie] = useState("");
  const [woning, setWoning] = useState("");
  const [grootte, setGrootte] = useState("");
  const [fotos, setFotos] = useState<Record<string, string[]>>({});
  const [voorbeeld, setVoorbeeld] = useState<Record<string, boolean>>({});
  const [melding, setMelding] = useState<Record<string, string>>({});
  const [gegevens, setGegevens] = useState<Gegevens>(LEEG);
  const [fout, setFout] = useState("");
  const [gepland, setGepland] = useState(false);
  const [stijl, setStijl] = useState<"fotos" | "tellen">("fotos");
  const [telType, setTelType] = useState("");
  const [telSpoed, setTelSpoed] = useState(false);
  const [telling, setTelling] = useState<Record<string, number>>({});
  const [openCat, setOpenCat] = useState("woonkamer");
  const [maten, setMaten] = useState<Record<string, Maat>>({});
  const [maatOpen, setMaatOpen] = useState("");
  const [cm, setCm] = useState({ l: "", b: "", h: "" });
  const [cmFout, setCmFout] = useState(false);
  const [eigen, setEigen] = useState<Eigen[]>([]);
  const [eigenOpen, setEigenOpen] = useState("");
  const [eigenInv, setEigenInv] = useState({ naam: "", maat: "middel", l: "", b: "", h: "" });
  const [eigenFout, setEigenFout] = useState("");
  const kop = useRef<HTMLHeadingElement>(null);
  const eersteKeer = useRef(true);
  const alleFotos = useRef<string[]>([]);

  useEffect(() => {
    if (eersteKeer.current) {
      eersteKeer.current = false;
      return;
    }
    kop.current?.focus({ preventScroll: true });
  }, [stap, woningScherm, stijl]);

  useEffect(() => () => alleFotos.current.forEach((url) => URL.revokeObjectURL(url)), []);

  const aantal = (kamer: string) => (voorbeeld[kamer] ? 3 : (fotos[kamer]?.length ?? 0));
  const kamers = ruimtesVoor(situatie, woning);
  const metFotos = kamers.filter(([k]) => aantal(k) > 0);
  // Zeker: elke ruimte met foto’s heeft er minstens 2. Eén foto laat een deel van de ruimte niet zien.
  const zekerheid = !metFotos.length ? "onzeker" : metFotos.every(([k]) => aantal(k) >= 2) ? "zeker" : "twijfel";

  const basis = (WONINGEN.find((w) => w.id === woning)?.m3 ?? 24) * (GROOTTES.find((g) => g.id === grootte)?.factor ?? 1);
  const geteld = Math.round((Object.entries(telling).reduce((som, [id, n]) => som + n * m3PerStuk(id, maten[id]), 0) + eigen.reduce((som, e) => som + e.n * m3Eigen(e.maat), 0)) * 10) / 10;
  const catM3 = (c: (typeof CATEGORIEEN)[number]) => c.items.reduce((n, [id]) => n + (telling[id] ?? 0) * m3PerStuk(id, maten[id]), 0) + eigen.reduce((n, e) => n + (e.cat === c.id ? e.n * m3Eigen(e.maat) : 0), 0);
  const zelf = stijl === "tellen";
  const heelVolume = basis * (SITUATIES.find((s) => s.id === situatie)?.factor ?? 1);
  const kamerM3 = (deel: number) => Math.round(heelVolume * deel * 10) / 10;
  const volume = zelf ? geteld : Math.round(metFotos.reduce((som, [, deel]) => som + kamerM3(deel), 0) * 10) / 10;
  const stapje = Math.max(1, tarieven.afronden);
  const spoed = (zelf ? telSpoed : situatie === "spoed") ? 1 + tarieven.spoed / 100 : 1;
  const prijs = Math.max(tarieven.minimum, volume * tarieven.perM3 * spoed);
  // Met foto's: marge naar beide kanten, afhankelijk van hoe goed alles in beeld is.
  // Zelf tellen: de onderkant is de telling, de bovenkant 20% erbij voor wat vergeten wordt, plus 10% marge.
  const marge = zekerheid === "zeker" ? 0.1 : 0.22;
  const van = zelf ? Math.max(tarieven.minimum, Math.round(prijs / stapje) * stapje) : Math.max(tarieven.minimum, Math.floor((prijs * (1 - marge)) / stapje) * stapje);
  const tot = zelf
    ? Math.max(van + stapje, Math.ceil((Math.max(tarieven.minimum, geteld * (1 + TEL_MARGE) * tarieven.perM3 * spoed) * 1.1) / stapje) * stapje)
    : Math.max(van + stapje, Math.ceil((prijs * (1 + marge)) / stapje) * stapje);
  const TEL_TYPES = [...WONINGEN.map(({ id, naam }) => ({ id, naam })), { id: "opslag", naam: "Zolder of berging" }, { id: "leeg", naam: "Leeg beginnen" }];
  function kiesType(id: string) {
    setTelType(id);
    setTelling(id === "leeg" ? {} : { ...(GEMIDDELD[id] ?? {}) });
    if (id === "leeg") setEigen([]);
    setFout("");
  }
  function wisselStijl(nieuw: "fotos" | "tellen") {
    if (nieuw === stijl) return;
    setStijl(nieuw);
    setFout("");
    setStap(nieuw === "tellen" ? 3 : 1);
    setWoningScherm("soort");
  }
  const tel = (id: string, d: number) => setTelling((t) => {
    const n = Math.max(0, Math.min(99, (t[id] ?? 0) + d));
    const nieuw = { ...t };
    if (n) nieuw[id] = n;
    else delete nieuw[id];
    return nieuw;
  });
  function openMaat(id: string) {
    if (maatOpen === id) return setMaatOpen("");
    const m = maten[id];
    setCm(Array.isArray(m) ? { l: String(m[0]), b: String(m[1]), h: String(m[2]) } : { l: "", b: "", h: "" });
    setCmFout(false);
    setMaatOpen(id);
  }
  function zetMaat(id: string, m: Maat | "normaal") {
    setMaten((x) => {
      const nieuw = { ...x };
      if (m === "normaal") delete nieuw[id];
      else nieuw[id] = m;
      return nieuw;
    });
    setMaatOpen("");
  }
  function gebruikCm(id: string) {
    const w = [cm.l, cm.b, cm.h].map((x) => Math.round(Number(x)));
    if (!w.every((x) => x >= 5 && x <= 500)) return setCmFout(true);
    zetMaat(id, w as [number, number, number]);
  }
  function openEigen(cat: string) {
    setEigenOpen(eigenOpen === cat ? "" : cat);
    setEigenInv({ naam: "", maat: "middel", l: "", b: "", h: "" });
    setEigenFout("");
  }
  function voegEigenToe(cat: string) {
    const naam = eigenInv.naam.replace(/\s+/g, " ").trim().slice(0, 60);
    if (naam.length < 2) return setEigenFout("Vul in wat het is.");
    let maat: EigenMaat = eigenInv.maat as EigenMaat;
    if (eigenInv.l || eigenInv.b || eigenInv.h) {
      const w = [eigenInv.l, eigenInv.b, eigenInv.h].map((x) => Math.round(Number(x)));
      if (!w.every((x) => x >= 5 && x <= 500)) return setEigenFout("Vul lengte, breedte en hoogte in, elk tussen 5 en 500 cm. Of kies hierboven een grootte.");
      maat = w as [number, number, number];
    }
    if (eigen.length >= 30) return setEigenFout("U kunt maximaal 30 eigen voorwerpen toevoegen. Tel de rest als dozen of losse spullen.");
    setEigen((x) => {
      const i = x.findIndex((e) => e.cat === cat && e.naam.toLowerCase() === naam.toLowerCase() && JSON.stringify(e.maat) === JSON.stringify(maat));
      if (i < 0) return [...x, { cat, naam, n: 1, maat }];
      return x.map((e, j) => (j === i ? { ...e, n: Math.min(99, e.n + 1) } : e));
    });
    setEigenOpen("");
    setFout("");
  }
  const telEigen = (i: number, d: number) => setEigen((x) => x.map((e, j) => (j === i ? { ...e, n: Math.max(0, Math.min(99, e.n + d)) } : e)).filter((e) => e.n > 0));
  const oppervlakte = Math.round(basis * 3.3);
  const voornaam = gegevens.naam.trim().split(" ")[0] || "Anna";

  async function voegToe(kamer: string, bestanden: FileList | null) {
    if (!bestanden) return;
    const goed: string[] = [];
    let teDonker = 0;
    for (const bestand of Array.from(bestanden).slice(0, 4)) {
      const url = URL.createObjectURL(bestand);
      alleFotos.current.push(url);
      if ((await helderheid(url)) < 45) teDonker += 1;
      else goed.push(url);
    }
    setFotos((f) => ({ ...f, [kamer]: [...(f[kamer] ?? []), ...goed].slice(0, 4) }));
    setMelding((m) => ({ ...m, [kamer]: teDonker ? "Deze foto is te donker. Doe het licht aan en maak hem opnieuw." : "" }));
  }

  function verstuur(e: FormEvent) {
    e.preventDefault();
    if (!gegevens.naam.trim() || !/^\S+@\S+\.\S+$/.test(gegevens.email) || !/^\d{4}\s?[a-zA-Z]{2}$/.test(gegevens.postcode.trim()) || !gegevens.huisnummer.trim()) {
      setFout("Vul uw naam, e-mailadres, postcode en huisnummer in.");
      return;
    }
    setFout("");
    setStap(5);
  }

  function opnieuw() {
    setStap(1);
    setWoningScherm("soort");
    setSituatie("");
    setWoning("");
    setGrootte("");
    setFotos({});
    setVoorbeeld({});
    setMelding({});
    setGegevens(LEEG);
    setGepland(false);
    setTelling({});
    setTelType("");
    setTelSpoed(false);
    setOpenCat("woonkamer");
    if (stijl === "tellen") setStap(3);
  }

  const terug = (actie: () => void) => (
    <button type="button" onClick={actie} className={`${tekstLink} mt-7 inline-block`}>
      Terug
    </button>
  );
  const vraag = (tekst: string) => (
    <h3 ref={kop} tabIndex={-1} className="font-serif text-[clamp(2rem,1.2vw+1.5rem,2.75rem)] font-normal leading-none mb-6 outline-none">
      {tekst}
    </h3>
  );
  return (
    <Layout>
      <SEO
        title="Demo prijsindicatie-systeem voor ontruimers"
        description="Probeer het prijsindicatie-systeem zoals je klant het op jouw website ziet. Met één regel code staat het op je eigen site."
        path="/demo-prijsindicatie"
      />
      <section className="demo-groei wrap pt-5 md:pt-6 pb-10 md:pb-14">
        <DemoKop titel={<>Probeer het prijsindicatie-systeem<Punt /></>} />
        {/* WAT DE KLANT ZIET */}
          <div className="rounded-2xl border border-mist bg-white p-5 md:p-8">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-mist pb-3">
              <p className="font-semibold text-zwart">Voorbeeld Ontruimingen</p>
              <p className="text-sm text-slate">Staat op de website van de ontruimer</p>
            </div>
            <div role="group" aria-label="Hoe wilt u uw prijs berekenen?" className="mb-6 grid gap-2 rounded-2xl bg-mist/45 p-1.5 sm:grid-cols-2">
              {([
                ["fotos", "Met foto’s", "Stap voor stap, wij schatten de hoeveelheid"],
                ["tellen", "Zelf tellen", "Tel uw spullen en zie direct een prijs"],
              ] as const).map(([id, titel, uitleg]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={stijl === id}
                  onClick={() => wisselStijl(id)}
                  className="rounded-xl px-4 py-3 text-left text-zwart transition-colors duration-200 hover:bg-white/70 aria-pressed:bg-zwart aria-pressed:text-bot aria-pressed:hover:bg-zwart"
                >
                  <span className="block font-semibold">{titel}</span>
                  <span className="block text-sm opacity-75">{uitleg}</span>
                </button>
              ))}
            </div>
            <div className={`mb-6 ${zelf ? "hidden" : ""}`}>
              <p className="mb-2 text-sm text-slate tabular-nums">Stap {stap} van 5</p>
              <div className="h-1.5 overflow-hidden rounded-full bg-mist" aria-hidden="true">
                <div className="h-full origin-left rounded-full bg-zwart transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${stap / 5})` }} />
              </div>
            </div>

            {stap === 1 && (
              <>
                {vraag("Wat moet er leeg?")}
                <Keuzes opties={SITUATIES} gekozen={situatie} kies={(id) => { setSituatie(id); setWoningScherm("soort"); setStap(2); }} />
              </>
            )}

            {stap === 2 && woningScherm === "soort" && (
              <>
                {vraag("Wat voor woning is het?")}
                <Keuzes opties={WONINGEN} gekozen={woning} kies={(id) => { setWoning(id); setWoningScherm("grootte"); }} />
                {terug(() => setStap(1))}
              </>
            )}

            {stap === 2 && woningScherm === "grootte" && (
              <>
                {vraag("Hoe groot is de woning?")}
                <Keuzes opties={GROOTTES} gekozen={grootte} kies={(id) => { setGrootte(id); setStap(3); }} />
                {terug(() => setWoningScherm("soort"))}
              </>
            )}

            {stap === 3 && zelf && (
              <>
                <h3 ref={kop} tabIndex={-1} className="font-serif text-[clamp(2rem,1.2vw+1.5rem,2.75rem)] font-normal leading-none outline-none">
                  Bereken uw volume en prijs
                </h3>
                <p className="mt-3 mb-6 max-w-[52ch] text-grijs leading-relaxed">
                  Tel wat er in de woning staat. U ziet meteen hoeveel m³ het is en in welke prijsklasse uw ontruiming valt.
                </p>
                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                  <div>
                    <div className="rounded-xl border border-mist bg-mist/35 p-4 md:p-5">
                      <p className="font-serif text-2xl leading-none text-zwart">Begin met een woningtype</p>
                      <p className="mt-2 text-sm text-slate">We zetten er een gemiddelde inboedel in. Daarna past u de aantallen aan tot het klopt.</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {TEL_TYPES.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            aria-pressed={telType === t.id}
                            onClick={() => kiesType(t.id)}
                            className="min-h-11 rounded-full border border-rand/40 bg-white px-4 text-[0.95rem] font-semibold text-zwart transition-colors duration-200 hover:border-zwart aria-pressed:border-zwart aria-pressed:bg-zwart aria-pressed:text-bot"
                          >
                            {t.naam}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-slate">
                      <span className="font-semibold text-zwart">Tip:</span> is iets groter of kleiner dan normaal? Tik bij dat voorwerp op ‘andere maat’. Staat iets er niet bij? Kies onderaan een kamer ‘Iets anders toevoegen’. Hoe preciezer, hoe beter de prijs.
                    </p>
                    <div className="mt-3 grid gap-3">
                      {CATEGORIEEN.map((c) => {
                        const m3 = catM3(c);
                        const open = openCat === c.id;
                        return (
                          <div key={c.id} className={`rounded-xl border bg-white transition-colors duration-200 ${open ? "border-zwart" : "border-mist"}`}>
                            <button type="button" aria-expanded={open} onClick={() => setOpenCat(open ? "" : c.id)} className="flex w-full items-center gap-3 px-4 py-4 text-left md:px-5">
                              <span className="font-semibold text-zwart">{c.naam}</span>
                              {m3 > 0 && <span className="rounded-full bg-mist px-2.5 py-0.5 text-sm font-semibold text-groen-mid">{kommaM3(m3)} m³</span>}
                              <span aria-hidden="true" className={`ml-auto inline-block size-2.5 border-b-2 border-r-2 border-zwart transition-transform duration-200 ${open ? "translate-y-0.5 -rotate-135" : "-translate-y-0.5 rotate-45"}`} />
                            </button>
                            {open && (
                              <ul className="divide-y divide-mist border-t border-mist px-4 md:px-5">
                                {c.items.map(([id, naam, per]) => {
                                  const n = telling[id] ?? 0;
                                  const maat = maten[id];
                                  return (
                                    <li key={id} className="py-3">
                                     <div className="flex items-center justify-between gap-4">
                                      <span className="text-zwart">
                                        {naam}
                                        <span className="block text-sm text-slate">
                                          {kommaM3(m3PerStuk(id, maat))} m³ per stuk{maat ? ` (${maatNaam(maat)})` : ""} ·{" "}
                                          <button type="button" aria-expanded={maatOpen === id} onClick={() => openMaat(id)} className="text-groen-mid underline underline-offset-2 hover:text-zwart">
                                            {maat ? "maat aanpassen" : "andere maat?"}
                                          </button>
                                        </span>
                                      </span>
                                      <span className="flex items-center gap-3">
                                        <button type="button" aria-label={`Eén minder: ${naam}`} disabled={!n} onClick={() => tel(id, -1)} className="grid size-9 place-items-center rounded-full border border-rand/50 bg-white text-lg leading-none text-zwart transition-colors hover:border-zwart disabled:opacity-35 disabled:hover:border-rand/50">−</button>
                                        <span aria-live="polite" className={`w-6 text-center font-semibold tabular-nums ${n ? "text-zwart" : "text-slate"}`}>{n}</span>
                                        <button type="button" aria-label={`Eén meer: ${naam}`} onClick={() => tel(id, 1)} className="grid size-9 place-items-center rounded-full border border-rand/50 bg-white text-lg leading-none text-zwart transition-colors hover:border-zwart">+</button>
                                      </span>
                                     </div>
                                      {maatOpen === id && (
                                        <div role="group" aria-label={`Maat van ${naam}`} className="mt-3 rounded-lg bg-mist/40 p-3">
                                          <div className="flex flex-wrap gap-2">
                                            {([["klein", "Klein", per * MAAT_FACTOR.klein], ["normaal", "Normaal", per], ["groot", "Groot", per * MAAT_FACTOR.groot]] as const).map(([w, label, m3]) => (
                                              <button
                                                key={w}
                                                type="button"
                                                aria-pressed={(typeof maat === "string" ? maat : maat ? "" : "normaal") === w}
                                                onClick={() => zetMaat(id, w)}
                                                className="min-h-10 rounded-full border border-rand/40 bg-white px-3.5 text-sm font-semibold text-zwart transition-colors hover:border-zwart aria-pressed:border-zwart aria-pressed:bg-zwart aria-pressed:text-bot"
                                              >
                                                {label} <span className="font-normal opacity-70">{kommaM3(m3)} m³</span>
                                              </button>
                                            ))}
                                          </div>
                                          <p className="mt-3 text-sm text-slate">Of vul de maat precies in, in cm:</p>
                                          <form className="mt-1.5 flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); gebruikCm(id); }}>
                                            {([["l", "Lengte"], ["b", "Breedte"], ["h", "Hoogte"]] as const).map(([k, label]) => (
                                              <label key={k} className="grid gap-0.5 text-xs text-slate">
                                                {label}
                                                <input type="number" inputMode="numeric" min={5} max={500} value={cm[k]} onChange={(e) => { setCm((x) => ({ ...x, [k]: e.target.value })); setCmFout(false); }} className="h-10 w-20 rounded-lg border border-rand/40 bg-white px-2 text-base text-zwart" />
                                              </label>
                                            ))}
                                            <button type="submit" className="h-10 rounded-lg border border-zwart bg-white px-3.5 text-sm font-semibold text-zwart hover:bg-zwart hover:text-bot">Gebruik</button>
                                          </form>
                                          {cmFout && <p role="alert" className="mt-2 text-sm font-semibold text-zwart">Vul lengte, breedte en hoogte in, elk tussen 5 en 500 cm.</p>}
                                        </div>
                                      )}
                                    </li>
                                  );
                                })}
                                {eigen.map((e, i) => e.cat !== c.id ? null : (
                                  <li key={`eigen-${i}`} className="flex items-center justify-between gap-4 py-3">
                                    <span className="text-zwart">
                                      {e.naam}
                                      <span className="block text-sm text-slate">{kommaM3(m3Eigen(e.maat))} m³ per stuk ({eigenMaatNaam(e.maat)}) · zelf toegevoegd</span>
                                    </span>
                                    <span className="flex items-center gap-3">
                                      <button type="button" aria-label={`Eén minder: ${e.naam}`} onClick={() => telEigen(i, -1)} className="grid size-9 place-items-center rounded-full border border-rand/50 bg-white text-lg leading-none text-zwart transition-colors hover:border-zwart">−</button>
                                      <span aria-live="polite" className="w-6 text-center font-semibold tabular-nums text-zwart">{e.n}</span>
                                      <button type="button" aria-label={`Eén meer: ${e.naam}`} onClick={() => telEigen(i, 1)} className="grid size-9 place-items-center rounded-full border border-rand/50 bg-white text-lg leading-none text-zwart transition-colors hover:border-zwart">+</button>
                                    </span>
                                  </li>
                                ))}
                                <li className="py-3">
                                  {eigenOpen !== c.id ? (
                                    <button type="button" aria-expanded={false} onClick={() => openEigen(c.id)} className="min-h-11 rounded-full border border-dashed border-rand/60 bg-white px-4 text-sm font-semibold text-groen-mid transition-colors hover:border-zwart hover:text-zwart">
                                      + Iets anders toevoegen
                                    </button>
                                  ) : (
                                    <form role="group" aria-label="Iets anders toevoegen" className="rounded-lg bg-mist/40 p-3" onSubmit={(ev) => { ev.preventDefault(); voegEigenToe(c.id); }}>
                                      <label className="grid gap-1 text-sm font-semibold text-zwart">
                                        Wat is het?
                                        <input autoFocus type="text" maxLength={60} autoComplete="off" placeholder="Bijv. hometrainer" value={eigenInv.naam} onChange={(ev) => { setEigenInv((x) => ({ ...x, naam: ev.target.value })); setEigenFout(""); }} className="h-11 rounded-lg border border-rand/40 bg-white px-3 text-base font-normal text-zwart" />
                                      </label>
                                      <p className="mt-3 text-sm text-slate">Hoe groot ongeveer?</p>
                                      <div className="mt-1.5 flex flex-wrap gap-2">
                                        {EIGEN_MATEN.map(([w, label, m3, uitleg]) => (
                                          <button
                                            key={w}
                                            type="button"
                                            aria-pressed={!(eigenInv.l || eigenInv.b || eigenInv.h) && eigenInv.maat === w}
                                            onClick={() => setEigenInv((x) => ({ ...x, maat: w, l: "", b: "", h: "" }))}
                                            className="min-h-10 rounded-full border border-rand/40 bg-white px-3.5 text-sm font-semibold text-zwart transition-colors hover:border-zwart aria-pressed:border-zwart aria-pressed:bg-zwart aria-pressed:text-bot"
                                          >
                                            {label} <span className="font-normal opacity-70">{kommaM3(m3)} m³, {uitleg}</span>
                                          </button>
                                        ))}
                                      </div>
                                      <p className="mt-3 text-sm text-slate">Of vul de maat precies in, in cm:</p>
                                      <div className="mt-1.5 flex flex-wrap items-end gap-2">
                                        {([["l", "Lengte"], ["b", "Breedte"], ["h", "Hoogte"]] as const).map(([k, label]) => (
                                          <label key={k} className="grid gap-0.5 text-xs text-slate">
                                            {label}
                                            <input type="number" inputMode="numeric" min={5} max={500} value={eigenInv[k]} onChange={(ev) => { setEigenInv((x) => ({ ...x, [k]: ev.target.value })); setEigenFout(""); }} className="h-10 w-20 rounded-lg border border-rand/40 bg-white px-2 text-base text-zwart" />
                                          </label>
                                        ))}
                                      </div>
                                      <div className="mt-3 flex flex-wrap items-center gap-3">
                                        <button type="submit" className="h-10 rounded-lg border border-zwart bg-white px-4 text-sm font-semibold text-zwart hover:bg-zwart hover:text-bot">Toevoegen</button>
                                        <button type="button" onClick={() => setEigenOpen("")} className="text-sm text-slate underline underline-offset-2 hover:text-zwart">Annuleren</button>
                                      </div>
                                      {eigenFout && <p role="alert" className="mt-2 text-sm font-semibold text-zwart">{eigenFout}</p>}
                                    </form>
                                  )}
                                </li>
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {/* Telefoon: volume en prijs lopen onderin mee, zodat de klant ziet wat elke tik doet. */}
                    <div aria-hidden="true" className="sticky bottom-3 z-10 mt-4 flex items-center justify-between gap-3 rounded-xl bg-zwart px-4 py-3 text-bot shadow-lg lg:hidden">
                      <span className="font-serif text-[1.75rem] leading-none whitespace-nowrap">{kommaM3(geteld)} m³</span>
                      <span className="text-right text-sm font-semibold">{geteld ? `${euro(van)} tot ${euro(tot)}` : "Nog niets ingevuld"}</span>
                    </div>
                    <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-mist bg-white px-4 py-4 md:px-5">
                      <input type="checkbox" checked={telSpoed} onChange={(e) => setTelSpoed(e.target.checked)} className="size-5 accent-zwart" />
                      <span className="text-zwart">
                        <span className="font-semibold">Spoed, binnen 3 werkdagen</span>
                        <span className="block text-sm text-slate">{tarieven.spoed}% toeslag</span>
                      </span>
                    </label>
                  </div>

                  <aside role="status" className="rounded-2xl bg-zwart p-6 text-bot shadow-lg lg:sticky lg:top-28">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zilver">Uw volume</p>
                    <p className="mt-3 font-serif text-[2.75rem] leading-none tabular-nums">{kommaM3(geteld)} <span className="text-2xl">m³</span></p>
                    <div className="my-5 h-px bg-lijn-donker" />
                    {geteld ? (
                      <>
                        <p className="font-serif text-[2rem] leading-tight tabular-nums">{euro(van)} tot {euro(tot)}</p>
                        <p className="mt-3 text-sm text-zilver-licht leading-relaxed">Indicatie inclusief btw, afvoer en stortkosten. De vaste prijs spreken we af na een gratis bezichtiging.</p>
                      </>
                    ) : (
                      <>
                        <p className="font-serif text-[2rem] leading-tight">Nog niets ingevuld</p>
                        <p className="mt-3 text-sm text-zilver-licht leading-relaxed">Kies hiernaast een woningtype of tel zelf wat er staat.</p>
                      </>
                    )}
                    {geteld > 0 && (
                      <ul className="mt-5 border-t border-lijn-donker pt-4 text-sm">
                        {CATEGORIEEN.map((c) => {
                          const m3 = catM3(c);
                          return m3 > 0 ? (
                            <li key={c.id} className="flex justify-between gap-3 py-1.5">
                              <span className="text-zilver-licht">{c.naam}</span>
                              <span className="font-semibold">{kommaM3(m3)} m³</span>
                            </li>
                          ) : null;
                        })}
                      </ul>
                    )}
                    <button type="button" onClick={() => { if (!geteld) return setFout("Tel minstens één voorwerp, of kies een woningtype."); setFout(""); setStap(4); }} className={`${knopPrimairDonker} mt-6 w-full`}>
                      Vraag de vaste prijs aan
                    </button>
                    {fout && <p role="alert" className="mt-3 text-sm font-semibold text-bot">{fout}</p>}
                    <p className="mt-4 text-xs text-zilver leading-relaxed">Indicatie op basis van de tarieven van Voorbeeld Ontruimingen (voorbeeld).</p>
                  </aside>
                </div>
              </>
            )}

            {stap === 3 && stijl === "fotos" && (
              <>
                {vraag("Foto’s per kamer")}
                <p className="mb-6 text-grijs leading-relaxed">
                  Maak per ruimte 2 tot 4 foto’s. Doe het licht aan en houd uw telefoon liggend. Zet geen mensen, papieren of medicijnen in beeld. Alleen ruimtes met foto’s tellen mee in de prijs.
                </p>
                <ul className="divide-y divide-mist border-y border-mist">
                  {kamers.map(([kamer, deel]) => (
                    <li key={kamer} className="py-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-zwart">{kamer}</p>
                          <p className="text-sm text-slate tabular-nums">{aantal(kamer) >= 2 ? `${aantal(kamer)} foto’s, klaar` : `${aantal(kamer)} van minimaal 2 foto’s`}{aantal(kamer) > 0 && ` · ongeveer ${kommaM3(kamerM3(deel))} m³`}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                          <button type="button" onClick={() => setVoorbeeld((v) => ({ ...v, [kamer]: !v[kamer] }))} className={tekstLink}>
                            {voorbeeld[kamer] ? "Voorbeeldfoto’s weghalen" : "Gebruik voorbeeldfoto’s"}
                          </button>
                          <label className={`${knopSecundair} cursor-pointer focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-groen-mid`}>
                            Foto’s kiezen
                            <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { void voegToe(kamer, e.target.files); e.target.value = ""; }} />
                          </label>
                        </div>
                      </div>
                      {melding[kamer] && <p role="alert" className="mt-2 font-semibold text-zwart">{melding[kamer]}</p>}
                      {(fotos[kamer]?.length ?? 0) > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {fotos[kamer].map((url, i) => (
                            <img key={url} src={url} alt={`${kamer}, foto ${i + 1}`} className="size-16 rounded-md object-cover" />
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
                <div role="status" className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-xl bg-zwart px-5 py-4 text-bot">
                  <span className="font-serif text-[1.75rem] leading-none whitespace-nowrap tabular-nums">{kommaM3(volume)} m³</span>
                  <span className="font-semibold tabular-nums">{metFotos.length ? `${euro(van)} tot ${euro(tot)}` : "Nog geen foto’s, dus nog geen prijs"}</span>
                </div>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  {terug(() => { setWoningScherm("grootte"); setStap(2); })}
                  <button type="button" onClick={() => setStap(4)} className={knopPrimair}>
                    Volgende stap
                  </button>
                </div>
              </>
            )}

            {stap === 4 && (
              <form onSubmit={verstuur} noValidate>
                {vraag("Uw gegevens en adres")}
                <div className="grid gap-5 sm:grid-cols-2">
                  {([
                    ["naam", "Naam", "Anna Bakker", "name"],
                    ["email", "E-mailadres", "anna@voorbeeld.nl", "email"],
                    ["telefoon", "Telefoonnummer (optioneel)", "06 12 34 56 78", "tel"],
                    ["postcode", "Postcode", "1234 AB", "postal-code"],
                    ["huisnummer", "Huisnummer", "12", "off"],
                  ] as const).map(([sleutel, label, voorbeeldTekst, auto]) => (
                    <label key={sleutel} className="block text-sm font-semibold text-zwart">
                      {label}
                      <input
                        value={gegevens[sleutel]}
                        onChange={(e) => setGegevens((g) => ({ ...g, [sleutel]: e.target.value }))}
                        placeholder={voorbeeldTekst}
                        autoComplete={auto}
                        className={veld}
                      />
                    </label>
                  ))}
                </div>
                <p className="mt-6 text-sm text-slate leading-relaxed">
                  {zelf ? "Uw telling gaat naar het ontruimingsbedrijf, dat hem bij de bezichtiging met u nakijkt." : "Uw foto’s worden met AI geanalyseerd en daarna door het ontruimingsbedrijf gecontroleerd."}
                </p>
                {fout && <p role="alert" className="mt-4 font-semibold text-zwart">{fout}</p>}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  {terug(() => setStap(3))}
                  <button type="submit" className={knopPrimair}>
                    Bekijk de indicatie
                  </button>
                </div>
              </form>
            )}

            {stap === 5 && (
              <>
                {vraag(`Bedankt, ${voornaam}!`)}
                <p className="text-sm text-slate tabular-nums">Referentienummer 2418 (voorbeeld)</p>
                <p className="mt-4 text-zwart leading-relaxed">
                  {zelf ? `Zelf geteld: ${kommaM3(geteld)} m³ aan spullen${telSpoed ? ", met spoed" : ""}.` : `${naamVan(SITUATIES, situatie)}, ${naamVan(WONINGEN, woning).toLowerCase()}. Ongeveer ${kommaM3(volume)} m³ aan spullen${metFotos.length ? ` (${metFotos.map(([k]) => k.toLowerCase()).join(", ")})` : ""}, ${oppervlakte} m² volgens het Kadaster (voorbeeld).`}
                </p>
                {!zelf && zekerheid === "onzeker" ? (
                  <div className="mt-6 border-t border-mist pt-6">
                    <p className="font-serif text-[2rem] leading-tight text-zwart">We komen graag eerst kijken</p>
                    <p className="mt-3 text-grijs leading-relaxed">
                      Zonder foto’s kunnen we nog geen betrouwbare indicatie geven. Daarom tonen we geen bedrag en plannen we een gratis bezichtiging met u in.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 border-t border-mist pt-6">
                    <p className="font-semibold text-zwart">Indicatieve prijs</p>
                    <p className="mt-1 font-serif text-[clamp(2.5rem,2vw+1.75rem,3.5rem)] leading-none text-zwart tabular-nums">
                      {euro(van)} tot {euro(tot)}
                    </p>
                    <p className="mt-3 text-sm text-slate leading-relaxed">
                      {zelf ? "Gebaseerd op wat u zelf heeft geteld. Bovenaan rekenen we wat extra voor wat vaak vergeten wordt, zoals de inhoud van kasten." : zekerheid === "zeker" ? "De ruimtes met foto’s zijn goed in beeld, dus het verschil tussen het laagste en het hoogste bedrag is klein." : "Niet elke ruimte heeft genoeg foto’s, dus het verschil tussen het laagste en het hoogste bedrag is groter."} Dit is geen offerte. De vaste prijs spreken we met u af na de bezichtiging.
                    </p>
                  </div>
                )}
                <div className="mt-7 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setGepland(true)} className={knopPrimair}>
                    Plan een gratis bezichtiging in
                  </button>
                  <button type="button" onClick={opnieuw} className={knopSecundair}>
                    Opnieuw beginnen
                  </button>
                </div>
                {gepland && (
                  <p role="status" className="mt-5 text-grijs leading-relaxed">
                    Op de echte website kiest je klant hier een moment en komt de aanvraag bij jou binnen.
                  </p>
                )}
              </>
            )}
            <p className="mt-6 border-t border-mist pt-3 text-center text-sm text-slate">Prijsindicatie-systeem door Brantomics AI</p>
          </div>
        <p className="mt-3 text-center text-sm text-grijs">Dit is een demo. De AI-schatting en de Kadastergegevens zijn hier nagebootst; bij zelf tellen rekent de demo echt met de m³ per voorwerp, de bedragen zijn voorbeelden en er wordt niets verstuurd. Je foto’s blijven in je eigen browser.</p>
      </section>

      <section className="bg-zwart text-bot">
        <div data-onthul className="demo-groei wrap py-8 md:py-10">
          <h2 className="text-section mb-6 max-w-[20ch]">Dit op je eigen site?</h2>
          <p className="mb-8 max-w-[56ch] text-lead text-grijs-licht leading-relaxed">Met één regel code staat het systeem op je eigen website, in je eigen kleuren. Je tarieven vullen we samen in.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className={knopPrimairDonker}>
              Plan een gesprek
            </Link>
            <Link to="/prijsindicatie" className={knopSecundairDonker}>
              Zo werkt het systeem
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
