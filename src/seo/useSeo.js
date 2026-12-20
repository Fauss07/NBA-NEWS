import { useEffect } from "react";
import { SITE_URL, SITE_NAME } from "./site";

function setMeta(selector, crear, valor) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(crear.tag);
    Object.entries(crear.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(crear.campo, valor);
}

// Actualiza título, descripción, canonical, Open Graph y datos estructurados por página.
export default function useSeo({ title, description, path = "/", jsonLd, noindex = false }) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;
    const completo = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    document.title = completo;

    setMeta('meta[name="description"]', { tag: "meta", attrs: { name: "description" }, campo: "content" }, description);
    setMeta('meta[name="robots"]', { tag: "meta", attrs: { name: "robots" }, campo: "content" },
      noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
    setMeta('link[rel="canonical"]', { tag: "link", attrs: { rel: "canonical" }, campo: "href" }, url);
    setMeta('meta[property="og:title"]', { tag: "meta", attrs: { property: "og:title" }, campo: "content" }, completo);
    setMeta('meta[property="og:description"]', { tag: "meta", attrs: { property: "og:description" }, campo: "content" }, description);
    setMeta('meta[property="og:url"]', { tag: "meta", attrs: { property: "og:url" }, campo: "content" }, url);

    // Datos estructurados específicos de la página (opcional)
    const viejo = document.getElementById("ld-pagina");
    if (viejo) viejo.remove();
    if (jsonLd) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = "ld-pagina";
      s.textContent = JSON.stringify(jsonLd.length ? jsonLd : jsonLd);
      document.head.appendChild(s);
    }
  }, [title, description, path, jsonLd, noindex]);
}
