import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrollt bij elke route-wissel naar boven, of naar het onderdeel achter de # (react-router doet dit niet vanzelf). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const doel = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (doel) doel.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
