import { HolidayLattes } from "@/app/(internal)/demo/bodega/holiday-lattes";
import { BodegaDashLink } from "@/app/(internal)/demo/bodega/bodega-dash-link";
import { BodegaSignalLogo } from "@/app/(internal)/demo/bodega/bodega-signal-logo";
import { FinaCalleSignature } from "@/app/(internal)/demo/bodega/fina-calle-signature";
import { VenueMenuLayout } from "@/venue-menu/VenueMenuLayout";
import { VenueMenuSection } from "@/venue-menu/VenueMenuSection";
import styles from "@/venue-menu/venue-menu.module.css";

// Location 02 keeps its own editable list. Starting recipes were transcribed
// from the photographed Signature Cafecito board, not another location’s live catalog.
export const signatureItems = [
  { name: "Bodega Cat", description: "Espresso, lavender & white mocha" },
  { name: "Spanish Latte", description: "Espresso & condensed milk" },
  { name: "Coco Loco", description: "Espresso, coconut & condensed milk" },
  { name: "La Isla", description: "Espresso, mocha & coconut" },
  { name: "Canela Love", description: "Espresso, cinnamon & nutmeg" },
] as const;
export const sealPath = "/assets/bodega/review/bodega-round-seal-review.webp";
export const signatureArtPath = "/assets/bodega/menu/premium/cafecito.webp";

export function SecondLocationMenu() {
  return (
    <VenueMenuLayout
      brandName="Bodega Café"
      brand={<BodegaSignalLogo />}
      previewLabel="Location 02"
      skipHref="#holiday-lattes"
      skipLabel="Skip to drinks"
      nav={<nav className={styles.sectionNav} aria-label="Menu categories"><a href="#holiday-lattes">Holiday</a><a href="#signature-cafecito">Signature cafecito</a></nav>}
      featured={<><p className={styles.sectionNote}>Virginia Beach Boulevard</p><BodegaDashLink location="boulevard" /></>}
      menu={<><HolidayLattes /><VenueMenuSection id="signature-cafecito" title="Signature cafecito" note="The house favorites" art={signatureArtPath} items={[...signatureItems]} /></>}
      game={null}
      visit={null}
      engagement={null}
      footer={<>
        <p>Online ordering is not available.</p>
        <a className={styles.poweredBy} href="https://finacalleos.com" aria-label="Powered by Fina Calle">
          <span>Powered by</span>
          <FinaCalleSignature />
        </a>
      </>}
    />
  );
}
