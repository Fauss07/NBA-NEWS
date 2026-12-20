import { SITE_URL } from "./site";

// Migas de pan para Google: items = [{ nombre, path }, ...]
export default function breadcrumbs(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.nombre,
      item: `${SITE_URL}${it.path}`
    }))
  };
}
