import { Routes, Route, Navigate } from "react-router-dom";
import { Home } from "./pages/Home";
import { Producten } from "./pages/Producten";
import { Ontruiming } from "./pages/Ontruiming";
import { Prijsindicatie } from "./pages/Prijsindicatie";
import { DemoPrijsindicatie } from "./pages/DemoPrijsindicatie";
import { DemoResponder } from "./pages/DemoResponder";
import { Vindbaarheid } from "./pages/Vindbaarheid";
import { Websites } from "./pages/Websites";
import { OverOns } from "./pages/OverOns";
import { Contact } from "./pages/Contact";
import { Privacybeleid } from "./pages/Privacybeleid";
import { AlgemeneVoorwaarden } from "./pages/AlgemeneVoorwaarden";
import { ScrollToTop } from "./components/ScrollToTop";

/** De router zelf staat in main.tsx (browser) en entry-server.tsx (build). */
function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/producten" element={<Producten />} />
        <Route path="/diensten" element={<Navigate to="/producten" replace />} />
        <Route path="/ontruiming" element={<Ontruiming />} />
        <Route path="/prijsindicatie" element={<Prijsindicatie />} />
        <Route path="/vindbaarheid" element={<Vindbaarheid />} />
        <Route path="/websites" element={<Websites />} />
        <Route path="/demo-prijsindicatie" element={<DemoPrijsindicatie />} />
        <Route path="/demo-responder" element={<DemoResponder />} />
        <Route path="/prijzen" element={<Navigate to="/producten" replace />} />
        <Route path="/over-ons" element={<OverOns />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacybeleid" element={<Privacybeleid />} />
        <Route path="/algemene-voorwaarden" element={<AlgemeneVoorwaarden />} />
        {/* nginx geeft bij een onbekend pad een 404 met de homepage als inhoud. */}
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
