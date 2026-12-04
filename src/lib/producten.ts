/** De vijf producten van Brantomics AI, op één plek. Geen prijzen: die komen in het voorstel. */
export interface Product {
  id: "website" | "vindbaarheid" | "prijsindicatie" | "email" | "reviews";
  naam: string;
  /** Wat het in de winkelstraat is. */
  straat: string;
  kort: string;
  uitleg: string;
  link: { to: string; label: string };
}

export const PRODUCTEN: Product[] = [
  {
    id: "website",
    naam: "Website",
    straat: "Je etalage",
    kort: "Een mooie, snelle website met foto’s van je eigen werk. Je klant ziet meteen wat je doet en wat het ongeveer kost.",
    uitleg: "Mensen kijken eerst naar binnen. Zien ze echt werk en een duidelijk verhaal, dan stappen ze sneller over de drempel.",
    link: { to: "/websites", label: "Bekijk de websites" },
  },
  {
    id: "vindbaarheid",
    naam: "Vindbaarheid",
    straat: "Je plek in de straat",
    kort: "We werken eraan dat mensen je vinden in Google, op de kaart en in AI zoals ChatGPT. Elke maand zie je wat het oplevert.",
    uitleg: "In een drukke straat komt er meer volk langs dan in een steegje. We zetten je bord op, wijzen mensen de weg en houden je plek bij.",
    link: { to: "/vindbaarheid", label: "Zo werkt vindbaarheid" },
  },
  {
    id: "prijsindicatie",
    naam: "Prijsindicatie-systeem",
    straat: "Je prijskaartjes",
    kort: "Klanten maken foto’s op je website, de AI schat in wat er staat en jouw tarieven maken er een prijsindicatie van.",
    uitleg: "Een winkel zonder prijzen loopt men voorbij. Met een prijsindicatie weet je klant meteen waar hij aan toe is.",
    link: { to: "/prijsindicatie", label: "Zo werkt het systeem" },
  },
  {
    id: "email",
    naam: "Email Responder",
    straat: "Iemand achter de toonbank",
    kort: "Voor elke klantmail staat een conceptantwoord klaar in je eigen inbox. Jij leest het na en verstuurt.",
    uitleg: "Wie binnenkomt, wil geholpen worden. Ook als jij net aan het werk bent, ligt er een antwoord voor je klaar.",
    link: { to: "/demo-responder", label: "Start de demo" },
  },
  {
    id: "reviews",
    naam: "Review-opvolging",
    straat: "Klanten die over je praten",
    kort: "Na de klus krijgt je klant een nette vraag om een review. Antwoorden op nieuwe reviews staan als concept klaar.",
    uitleg: "Wat anderen over je zeggen, telt zwaarder dan wat je zelf op de gevel zet.",
    link: { to: "/producten#reviews", label: "Lees meer" },
  },
];
