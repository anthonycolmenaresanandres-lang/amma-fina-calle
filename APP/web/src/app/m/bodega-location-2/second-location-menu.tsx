import { BodegaDashLink } from "@/app/(internal)/demo/bodega/bodega-dash-link";
import { BodegaSignalLogo } from "@/app/(internal)/demo/bodega/bodega-signal-logo";
import { FinaCalleSignature } from "@/app/(internal)/demo/bodega/fina-calle-signature";
import { VenueMenuLayout } from "@/venue-menu/VenueMenuLayout";
import { VenueMenuSection, type VenueMenuItem } from "@/venue-menu/VenueMenuSection";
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

const matchaItems: VenueMenuItem[] = [
  { name: "Matcha Latte" },
  { name: "Coquito", description: "Coconut, cinnamon, condensed milk, vanilla & cinnamon cold foam" },
  { name: "Banana Bread", description: "Brown sugar, banana, vanilla & cinnamon cold foam" },
  { name: "Guayaba y Queso", description: "Guava purée, agave syrup & cream cheese cold foam" },
  { name: "Ube Coconut", description: "Coconut & ube cold foam" },
];

const winterItems: VenueMenuItem[] = [
  { name: "Santa’s Cookie", description: "Cookie butter syrup, Biscoff cookie butter, cold foam & Biscoff cookie crumbs" },
  { name: "White Xmas", description: "White mocha, toasted marshmallow & cold foam" },
  { name: "Coquito", description: "Cinnamon, nutmeg, vanilla, coconut & cinnamon cold foam" },
  { name: "Polar Express", description: "Peppermint mocha" },
  { name: "Gingerbread Chai" },
];

const breakfastItems: VenueMenuItem[] = [
  { name: "Ham & Swiss" },
  { name: "Turkey & Cheddar" },
  { name: "Chicken & Colby" },
  { name: "Bacon, Egg & Cheese" },
  { name: "Sausage, Egg & Cheese" },
];

const sandwichItems: VenueMenuItem[] = [
  { name: "Turkey Club" },
  { name: "Tuna Salad" },
  { name: "Egg Salad" },
  { name: "Chicken Pesto & Mozzarella" },
];

const pancakeItems: VenueMenuItem[] = [
  { name: "Nutella & Strawberry" },
  { name: "Syrup & Powdered Sugar" },
  { name: "Oreo & Chocolate Sauce" },
];

const bitesItems: VenueMenuItem[] = [
  { name: "Avocado Toast", description: "Multigrain toast, avocado & everything bagel seasoning", options: "Add-ons: eggs or bacon" },
  { name: "Chicken Caesar Wrap" },
  { name: "Bagel Selections", options: "Plain, sesame or everything" },
  { name: "Bread Selections", options: "Croissant, sourdough toast, multigrain toast, bagel or wrap" },
];

export function SecondLocationMenu() {
  return (
    <VenueMenuLayout
      brandName="Bodega Café"
      brand={<BodegaSignalLogo />}
      previewLabel="Location 02"
      skipHref="#signature-cafecito"
      skipLabel="Skip to the menu"
      nav={<nav className={styles.sectionNav} aria-label="Menu categories">
        <a href="#signature-cafecito">Signature lattes</a>
        <a href="#matcha">Matcha</a>
        <a href="#winter-drinks">Winter drinks</a>
        <a href="#bodega-bites">Bodega Bites</a>
      </nav>}
      featured={<><p className={styles.sectionNote}>Virginia Beach Boulevard</p><BodegaDashLink location="boulevard" /></>}
      menu={<>
        <VenueMenuSection id="signature-cafecito" title="Signature Lattes" note="The house favorites" art={signatureArtPath} items={[...signatureItems]} />
        <VenueMenuSection id="matcha" title="Matcha" note="Matcha lattes and flavors" items={matchaItems} />
        <VenueMenuSection id="winter-drinks" title="Winter Drinks" note="Seasonal specials" items={winterItems} />
        <VenueMenuSection id="bodega-bites" title="Bodega Bites" note="Avocado toast, wraps and bread choices" items={bitesItems} />
        <VenueMenuSection id="breakfast-sandwiches" title="Breakfast Sandwiches" note="Your choice of croissant or bagel" items={breakfastItems} />
        <VenueMenuSection id="signature-sandwiches" title="Signature Sandwiches" note="Bodega Bites" items={sandwichItems} />
        <VenueMenuSection id="mini-pancakes" title="Mini Pancakes" note="Choose your toppings" items={pancakeItems} />
      </>}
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
