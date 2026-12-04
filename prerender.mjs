// Genereert per route een eigen dist/<route>/index.html waarin alles al staat: de <title> en
// meta-tags, en de volledige pagina in #root. Zo lezen Bing, AI-zoekers en linkpreviews de site
// zonder JavaScript uit te voeren. In de browser neemt React deze HTML over (hydrateRoot in
// src/main.tsx). De pagina's worden getekend door src/entry-server.tsx.

import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

process.env.NODE_ENV = "production";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "dist");
const DIST_SSR = join(__dirname, "dist-ssr");
const SITE_URL = "https://brantomicsai.nl";
const DEELFOTO = `${SITE_URL}/deelfoto.jpg`;
const DEELFOTO_ALT = "Brantomics AI: Minder regelwerk. Meer tijd. Met een foto van Tom Vaessen en Bram van Veldhuisen.";

// Alleen gegevens die ook zichtbaar op de site staan (footer, contact en over ons).
const ORGANISATIE = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organisatie`,
  name: "Brantomics AI",
  legalName: "Brantomics AI VOF",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  image: DEELFOTO,
  description:
    "Voor transport- en praktijkbedrijven: een website, betere vindbaarheid, een prijsindicatie-systeem, de Email Responder en review-opvolging van Brantomics AI.",
  email: "info@brantomicsai.nl",
  telephone: "+31643122575",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Maarnse Grindweg 21",
    addressLocality: "Maarn",
    addressCountry: "NL",
  },
  vatID: "NL869394964B01",
  identifier: { "@type": "PropertyValue", propertyID: "KVK", value: "42032331" },
  founder: [
    { "@type": "Person", "@id": `${SITE_URL}/over-ons#bram`, name: "Bram van Veldhuisen", url: `${SITE_URL}/over-ons`, sameAs: ["https://www.linkedin.com/in/bram-van-veldhuisen-29027b402"] },
    { "@type": "Person", "@id": `${SITE_URL}/over-ons#tom`, name: "Tom Vaessen", url: `${SITE_URL}/over-ons`, sameAs: ["https://www.linkedin.com/in/tom-vaessen-5327343b3"] },
  ],
};

const ROUTES = [
  {
    path: "/",
    title: "AI voor transport- en praktijkbedrijven",
    description:
      "Voor transport- en praktijkbedrijven: een website, betere vindbaarheid, een prijsindicatie-systeem, de Email Responder en review-opvolging van Brantomics AI.",
  },
  {
    path: "/producten",
    title: "Producten",
    description:
      "Vijf producten voor transport- en praktijkbedrijven: een website, vindbaarheid, het prijsindicatie-systeem, de Email Responder en review-opvolging.",
  },
  {
    path: "/vindbaarheid",
    title: "Beter gevonden in Google en AI",
    description:
      "Het internet is één grote winkelstraat. Wij werken aan jouw mooiste plekje: in Google, op de kaart en in AI zoals ChatGPT. Met elke maand eerlijke cijfers.",
  },
  {
    path: "/websites",
    title: "Website laten maken voor je bedrijf",
    description:
      "Een mooie website met foto’s van je eigen werk en de prijsindicatie er meteen in. Kies uit vijf stijlen in de kleur van je logo. Pas online na jouw akkoord.",
  },
  {
    path: "/ontruiming",
    title: "AI voor ontruimers",
    description:
      "Voor ontruimers: een prijsindicatie-systeem op je eigen website, conceptantwoorden in je inbox en review-opvolging, persoonlijk ingericht.",
  },
  {
    path: "/prijsindicatie",
    title: "Prijsindicatie-systeem voor ontruimers",
    description:
      "Een prijsindicatie-systeem voor je eigen website: klanten maken foto’s per kamer en zien meteen een indicatie op basis van jouw tarieven.",
  },
  {
    path: "/demo-prijsindicatie",
    title: "Demo prijsindicatie-systeem voor ontruimers",
    description:
      "Probeer het prijsindicatie-systeem zoals je klant het op jouw website ziet. Met één regel code staat het op je eigen site.",
  },
  {
    path: "/demo-responder",
    title: "Demo Email Responder",
    description:
      "Probeer de demo van de Email Responder en zie hoe Brantomics AI een conceptantwoord opstelt in de toon van jouw bedrijf.",
  },
  {
    path: "/over-ons",
    title: "Over ons",
    description:
      "Brantomics AI is opgericht door Bram van Veldhuisen en Tom Vaessen. Twee ondernemers die AI-producten maken voor transport- en praktijkbedrijven.",
  },
  {
    path: "/contact",
    title: "Contact",
    description: "Plan een vrijblijvend gesprek met Brantomics AI. Vul het formulier in of bel Tom direct op 06-43122575.",
  },
  {
    path: "/privacybeleid",
    title: "Privacybeleid",
    description: "Privacybeleid van Brantomics AI.",
  },
  {
    path: "/algemene-voorwaarden",
    title: "Algemene Voorwaarden",
    description: "Algemene Voorwaarden van Brantomics AI.",
  },
];

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function buildHead(route, template) {
  const fullTitle = escapeHtml(route.path === "/" ? `${route.title} — Brantomics AI` : `${route.title} — Brantomics AI`);
  const description = escapeHtml(route.description);
  const url = `${SITE_URL}${route.path}`;

  const metaTags = `
    <title>${fullTitle}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${fullTitle}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Brantomics AI" />
    <meta property="og:locale" content="nl_NL" />
    <meta property="og:image" content="${DEELFOTO}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${DEELFOTO_ALT}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${fullTitle}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${DEELFOTO}" />`;
  const jsonLd = `
    <script type="application/ld+json">${JSON.stringify(ORGANISATIE).replace(/</g, "\\u003c")}</script>`;

  // Een functie als vervanging, zodat een $ in de tekst gewoon een $ blijft.
  return template.replace(/<title>.*?<\/title>/s, () => (route.path === "/" ? metaTags + jsonLd : metaTags));
}

const LEEG = '<div id="root"></div>';
const template = readFileSync(join(DIST, "index.html"), "utf-8");
if (!template.includes(LEEG)) throw new Error("dist/index.html heeft geen lege #root: draai eerst `vite build`.");

await build({
  root: __dirname,
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: "dist-ssr", emptyOutDir: true, copyPublicDir: false },
});
const { render } = await import(pathToFileURL(join(DIST_SSR, "entry-server.js")).href);

for (const route of ROUTES) {
  const inhoud = render(route.path);
  const tekens = inhoud.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().length;
  // Zonder deze controle zou een lege pagina ongemerkt live gaan.
  if (tekens < 800) throw new Error(`${route.path} heeft maar ${tekens} tekens tekst in de HTML.`);

  const html = buildHead(route, template).replace(LEEG, () => `<div id="root">${inhoud}</div>`);
  const map = join(DIST, route.path);
  mkdirSync(map, { recursive: true });
  writeFileSync(join(map, "index.html"), html);
  console.log(`Prerendered: ${route.path} (${tekens} tekens tekst)`);
}
rmSync(DIST_SSR, { recursive: true, force: true });
