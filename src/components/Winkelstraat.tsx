import { useState } from "react";
import { PRODUCTEN, type Product } from "../lib/producten";
import { knopSecundair } from "./ui";

/**
 * Het internet als winkelstraat. Elke knop zet één product aan of uit; de winkel in het midden
 * verandert mee. Zonder JavaScript staat alles aan en is de tekst gewoon te lezen.
 */
type Aan = Record<Product["id"], boolean>;
export const ALLES_AAN: Aan = { website: true, vindbaarheid: true, prijsindicatie: true, email: true, reviews: true };
const ALLES_UIT: Aan = { website: false, vindbaarheid: false, prijsindicatie: false, email: false, reviews: false };

const GROEN = "#0F3324", GROEN2 = "#27503D", IVOOR = "#F6F0E1", STEEN = "#EAE3D0", ZILVER = "#A7ACAD", ROOD = "#F22607", LICHT = "#FFE3A3";

/** Een pand: vlak met dak, ramen en een etalage. */
function Pand({ x, b, h, kleur, dak = "plat", winkel = true }: { x: number; b: number; h: number; kleur: string; dak?: "plat" | "punt" | "trap"; winkel?: boolean }) {
  const y = 470 - h, rij = Math.max(2, Math.floor(b / 62)), etages = Math.max(1, Math.floor((h - 150) / 78));
  return (
    <g>
      {dak === "punt" && <path d={`M${x - 4} ${y} L${x + b / 2} ${y - 62} L${x + b + 4} ${y} Z`} fill={kleur} />}
      {dak === "trap" && <path d={`M${x} ${y} v-18 h${b * 0.2} v-18 h${b * 0.18} v-18 h${b * 0.24} v18 h${b * 0.18} v18 h${b * 0.2} v18 Z`} fill={kleur} />}
      <rect x={x} y={y} width={b} height={h} fill={kleur} />
      {dak === "plat" && <rect x={x - 5} y={y - 8} width={b + 10} height={10} fill={kleur} />}
      {Array.from({ length: etages }, (_, e) =>
        Array.from({ length: rij }, (_, i) => {
          const rw = 26, ruimte = (b - rij * rw) / (rij + 1);
          return <rect key={`${e}-${i}`} x={x + ruimte + i * (rw + ruimte)} y={y + 26 + e * 78} width={rw} height={44} fill={IVOOR} opacity="0.55" />;
        }),
      )}
      {winkel && (
        <>
          <rect x={x + 12} y={362} width={b - 24} height={14} fill={IVOOR} opacity="0.5" />
          <rect x={x + 16} y={384} width={b - 62} height={64} fill={IVOOR} opacity="0.4" />
          <rect x={x + b - 38} y={384} width={24} height={86} fill={IVOOR} opacity="0.3" />
        </>
      )}
    </g>
  );
}

function Mens({ x, jas, spiegel = false, schaal = 1 }: { x: number; jas: string; spiegel?: boolean; schaal?: number }) {
  return (
    <g transform={`translate(${x} 492) scale(${spiegel ? -schaal : schaal} ${schaal})`}>
      <circle cx="0" cy="-78" r="10" fill="#C99A78" />
      <path d="M-13 -64 Q0 -72 13 -64 L16 -26 H-16 Z" fill={jas} />
      <path d="M-11 -26 L-13 0 H-5 L-1 -22 L5 0 H13 L10 -26 Z" fill={GROEN} />
    </g>
  );
}

export function Tekening({ aan }: { aan: Aan }) {
  const tel = Object.values(aan).filter(Boolean).length;
  const zacht = "transition-opacity duration-500 ease-out motion-reduce:transition-none";
  const z = (v: boolean) => `${zacht} ${v ? "opacity-100" : "opacity-0"}`;
  const omschrijving =
    tel === 0
      ? "Tekening van een winkelstraat. De winkel in het midden is donker en leeg, en er loopt niemand langs."
      : `Tekening van een winkelstraat. De winkel in het midden heeft: ${PRODUCTEN.filter((p) => aan[p.id]).map((p) => p.straat.toLowerCase()).join(", ")}.`;
  return (
    <svg viewBox="0 0 1200 560" role="img" aria-label={omschrijving} className="block h-auto w-[190%] max-w-none -ml-[45%] sm:ml-0 sm:w-full">
      <rect width="1200" height="560" fill={STEEN} />
      <circle cx="985" cy="112" r="46" fill={IVOOR} />
      {/* de straat achter en naast */}
      <Pand x={8} b={128} h={258} kleur="#B9BDB6" dak="trap" />
      <Pand x={150} b={118} h={218} kleur="#A9B0A6" dak="punt" />
      <Pand x={282} b={136} h={286} kleur="#C3C4BA" dak="plat" />
      <Pand x={782} b={130} h={262} kleur="#B4B9B0" dak="punt" />
      <Pand x={926} b={122} h={232} kleur="#C3C4BA" dak="trap" />
      <Pand x={1062} b={130} h={282} kleur="#A9B0A6" dak="plat" />
      {/* stoep en straat */}
      <rect y="470" width="1200" height="30" fill="#D9D2C1" />
      <rect y="500" width="1200" height="60" fill={ZILVER} opacity="0.55" />
      <g stroke={IVOOR} strokeWidth="4" strokeDasharray="46 34" opacity="0.8">
        <path d="M0 532 H1200" />
      </g>

      {/* jouw winkel */}
      <g>
        <path d="M434 214 L600 104 L766 214 Z" fill={aan.website ? GROEN : "#7F867F"} className="transition-[fill] duration-500 motion-reduce:transition-none" />
        <rect x="444" y="210" width="312" height="260" fill={aan.website ? GROEN2 : "#8F958D"} className="transition-[fill] duration-500 motion-reduce:transition-none" />
        <rect x="434" y="206" width="332" height="12" fill={aan.website ? GROEN : "#7F867F"} />
        {[482, 576, 670].map((x) => (
          <rect key={x} x={x} y="240" width="48" height="58" rx="3" fill={aan.website ? LICHT : "#A3A89F"} className="transition-[fill] duration-500 motion-reduce:transition-none" />
        ))}
        {/* gevelbord */}
        <rect x="462" y="312" width="276" height="38" rx="4" fill={aan.website ? IVOOR : "#A3A89F"} />
        <text x="600" y="339" textAnchor="middle" fontFamily="Instrument Serif, Georgia, serif" fontSize="27" fill={GROEN} opacity={aan.website ? 1 : 0.45}>
          Jouw bedrijf
        </text>
        {/* etalage */}
        <rect x="466" y="366" width="176" height="84" rx="3" fill={aan.website ? "#FFF3D2" : "#6F766F"} className="transition-[fill] duration-500 motion-reduce:transition-none" />
        <g className={z(aan.website)}>
          <rect x="482" y="384" width="54" height="42" fill={GROEN2} opacity="0.85" />
          <path d="M486 422 l14 -20 10 12 8 -9 14 17 Z" fill={IVOOR} />
          <rect x="552" y="384" width="74" height="8" fill={GROEN} />
          <rect x="552" y="399" width="58" height="6" fill={ZILVER} />
          <rect x="552" y="411" width="66" height="6" fill={ZILVER} />
          <rect x="466" y="356" width="176" height="14" fill={ROOD} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={488 + i * 44} y="356" width="22" height="14" fill={IVOOR} />
          ))}
        </g>
        {/* deur */}
        <rect x="662" y="366" width="66" height="104" rx="3" fill={aan.email ? "#FFF3D2" : "#5F665F"} className="transition-[fill] duration-500 motion-reduce:transition-none" />
        {/* prijskaartjes */}
        <g className={z(aan.prijsindicatie)}>
          {[[504, 432, "€"], [562, 430, "€"], [612, 433, "€"]].map(([x, y, t]) => (
            <g key={String(x)} transform={`translate(${x} ${y}) rotate(-7)`}>
              <path d="M-24 -12 H16 L26 0 L16 12 H-24 Z" fill={IVOOR} stroke={ROOD} strokeWidth="2.5" />
              <text x="-5" y="6" textAnchor="middle" fontSize="16" fontWeight="700" fill={GROEN} fontFamily="Schibsted Grotesk Variable, sans-serif">
                {t}
              </text>
            </g>
          ))}
        </g>
        {/* iemand achter de toonbank, met een brief */}
        <g className={z(aan.email)}>
          <circle cx="695" cy="398" r="11" fill="#C99A78" />
          <path d="M678 412 Q695 402 712 412 L714 470 H676 Z" fill={ROOD} />
          <g transform="translate(728 426) rotate(8)">
            <rect x="-20" y="-13" width="40" height="27" rx="2" fill={IVOOR} stroke={GROEN} strokeWidth="2" />
            <path d="M-20 -13 L0 4 L20 -13" fill="none" stroke={GROEN} strokeWidth="2" />
          </g>
        </g>
        {/* je plek: bord, wegwijzer en speld */}
        <g className={z(aan.vindbaarheid)}>
          <path d="M600 92 c-24 -26 -32 -38 -32 -52 a32 32 0 0 1 64 0 c0 14 -8 26 -32 52 Z" fill={ROOD} />
          <circle cx="600" cy="40" r="12" fill={IVOOR} />
          <g>
            <rect x="382" y="352" width="7" height="140" fill={GROEN} />
            <path d="M330 356 H424 L440 372 L424 388 H330 Z" fill={GROEN} />
            <text x="338" y="378" fontSize="15" fontWeight="600" fill={IVOOR} fontFamily="Schibsted Grotesk Variable, sans-serif">
              Hierheen
            </text>
          </g>
        </g>
      </g>

      {/* voorbijgangers: alleen als je plek goed is */}
      <g className={z(aan.vindbaarheid)}>
        <Mens x={292} jas="#8A5A00" />
        <Mens x={448} jas={GROEN2} />
        <Mens x={768} jas="#7A3B2E" spiegel />
        <Mens x={842} jas="#3E5A4D" spiegel />
        <Mens x={902} jas="#5F6664" spiegel schaal={0.78} />
      </g>
      {/* klanten die over je praten */}
      <g className={z(aan.reviews)}>
        <Mens x={812} jas={ROOD} spiegel />
        <g transform="translate(846 300)">
          <path d="M-64 -38 H64 a12 12 0 0 1 12 12 V22 a12 12 0 0 1 -12 12 H-26 L-46 62 L-44 34 H-64 a12 12 0 0 1 -12 -12 V-26 a12 12 0 0 1 12 -12 Z" fill={IVOOR} />
          <text x="0" y="8" textAnchor="middle" fontSize="27" fill={ROOD} letterSpacing="2">
            ★★★★★
          </text>
        </g>
      </g>
    </svg>
  );
}

export function Winkelstraat() {
  const [aan, setAan] = useState<Aan>(ALLES_AAN);
  const [laatst, setLaatst] = useState<Product["id"] | null>(null);
  const tel = Object.values(aan).filter(Boolean).length;
  const gekozen = PRODUCTEN.find((p) => p.id === laatst);

  return (
    <div className="grid lg:grid-cols-12 gap-x-8 gap-y-6 items-center">
      <div className="lg:col-span-8 min-w-0">
        <div className="overflow-hidden rounded-xl">
          <Tekening aan={aan} />
        </div>
        <p className="mt-3 min-h-12 text-grijs leading-relaxed" aria-live="polite">
          {gekozen && <strong className="font-semibold text-zwart">{gekozen.naam}. </strong>}
          {gekozen && `${gekozen.uitleg} `}
          {tel === 5 ? "Alles staat aan: zo valt jouw winkel op." : tel === 0 ? "Alles staat uit: iedereen loopt door naar een ander." : `${tel} van de 5 staan aan.`}
        </p>
      </div>
      <div className="lg:col-span-4">
        <p className="font-semibold text-zwart mb-3">Zet ze aan en uit</p>
        <div role="group" aria-label="Onderdelen van je winkel" className="grid gap-2">
          {PRODUCTEN.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={aan[p.id]}
              onClick={() => {
                setAan((v) => ({ ...v, [p.id]: !v[p.id] }));
                setLaatst(p.id);
              }}
              className={`flex min-h-12 items-center justify-between gap-4 rounded-xl border px-4 py-1.5 text-left transition-[background-color,border-color,color] duration-300 ${
                aan[p.id] ? "border-zwart bg-zwart text-bot" : "border-zilver bg-transparent text-zwart hover:border-zwart"
              }`}
            >
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{p.straat}</span>
                <span className={`block text-sm ${aan[p.id] ? "text-grijs-licht" : "text-grijs"}`}>{p.naam}</span>
              </span>
              <span aria-hidden="true" className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${aan[p.id] ? "bg-vermiljoen" : "bg-zilver"}`}>
                <span className={`absolute top-1 left-1 size-4 rounded-full bg-bot transition-transform duration-300 motion-reduce:transition-none ${aan[p.id] ? "translate-x-5" : ""}`} />
              </span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className={knopSecundair} onClick={() => setAan(tel === 5 ? ALLES_UIT : ALLES_AAN)}>
            {tel === 5 ? "Zet alles uit" : "Zet alles aan"}
          </button>
        </div>
      </div>
    </div>
  );
}
