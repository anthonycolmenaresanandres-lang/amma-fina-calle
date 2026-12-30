import type { MetadataRoute } from "next";

// Public marketing pages only. The news sitemap has its own publisher.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/for-restaurants", "/es/para-restaurantes", "/es/reino-de-los-cristales", "/case-studies/colattao", "/request-update"].map(
    (path) => ({ url: new URL(path, "https://finacalleos.com").href }),
  );
}
