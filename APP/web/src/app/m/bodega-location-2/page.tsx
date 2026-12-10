import type { Metadata } from "next";
import { SecondLocationMenu, sealPath } from "./second-location-menu";

const title = "Bodega Café | Virginia Beach Boulevard Menu";
const description = "Signature lattes, matcha, winter drinks and Bodega Bites at Bodega Café on Virginia Beach Boulevard.";
const url = "https://bodegacafe757.com/m/bodega-location-2";
const image = new URL(sealPath, url).href;

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Bodega Café",
    url,
    images: [{ url: image, alt: "Bodega Café seal" }],
  },
  twitter: { card: "summary", title, description, images: [image] },
};

export default function BodegaLocationTwoMenu() {
  return <SecondLocationMenu />;
}
