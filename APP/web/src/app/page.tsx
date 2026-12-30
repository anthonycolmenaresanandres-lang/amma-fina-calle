import type { Metadata, Viewport } from "next";
import { Barlow_Condensed } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HomeNavigation } from "./HomeNavigation";
import { LandingMotion } from "./LandingMotion";
import { MenuDemo } from "./MenuDemo";
import styles from "./page.module.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: "800",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fc-display",
});

const title = "Fina Calle | Websites, QR menus and games in Virginia Beach";
const description = "We build websites, games and managed QR menus for Virginia Beach restaurants and cafés. Try a price change, play a guest game and see monthly pricing.";

export const viewport: Viewport = { themeColor: "#000000" };

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const process = [
  { step: "01", title: "Talk it through", body: "Tell us what gets in the way for your team or your customers." },
  { step: "02", title: "Agree on scope", body: "We put the deliverables, price and timing in writing before work begins." },
  { step: "03", title: "Build and verify", body: "Try the working version on your phone and approve it before launch." },
];

function ExternalLink({ href, children, primary = false }: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a className={primary ? styles.primary : styles.row} href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const highlights = [
  {
    name: "Colattao", label: "Live café menu", href: "https://colattao-cafe-rush.vercel.app/menu",
    image: "/assets/colattao/colattao-menu-hero-4x5-v1.webp", position: "50% 29%",
  },
  {
    name: "Bodega Cafe", label: "Menu & game", href: "https://bodegacafe757.com/",
    image: "/assets/bodega/fall/cafe-interior.webp", position: "50% 0%",
  },
  {
    name: "Ironvale", label: "Strategy game", href: "#demos",
    image: "/assets/showcase/ironvale.webp", position: "50% 50%",
  },
];

function Highlights() {
  return (
    <section id="highlights" tabIndex={-1} className={styles.highlights} aria-label="Featured menus and game">
      {highlights.map(({ name, label, image, position, href }) => (
        <a className={styles.highlight} key={href} href={href}>
          <Image src={image} fill alt="" style={{ objectPosition: position }}
            sizes="(max-width: 599px) 90vw, (max-width: 899px) 32rem, (max-width: 1400px) 29vw, 403px" />
          <span className={styles.label}>{label}</span>
          <span className={styles.highlightName} translate="no">{name} <ArrowUpRight aria-hidden="true" /></span>
        </a>
      ))}
    </section>
  );
}

function Ironvale() {
  return (
    <section tabIndex={-1} id="demos" data-page="02" className={styles.feature} aria-labelledby="game-title">
      <div className={styles.world}>
        <Image src="/assets/showcase/ironvale.webp" alt="Ironvale’s coastal fortress and mountain passes"
          fill data-dust-target="proof" sizes="(min-width: 900px) 72vw, (min-width: 600px) 100vw, 155vw" />
      </div>
      <div className={styles.gameCopy}>
        <p className={styles.label}>Featured game <span>/</span> 3D strategy</p>
        <h2 id="game-title" translate="no">Ironvale</h2>
        <p className={styles.lead}>Lead a warband into real-time battles. Capture three castles to win the crown.</p>
        <ExternalLink primary href="https://ironvale-battle-for-the-vale.thony.chatgpt.site/">
          Play Ironvale
        </ExternalLink>
      </div>
      <details className={styles.breakdown}>
        <summary>How we built it <ArrowDown aria-hidden="true" /></summary>
        <div className={styles.inside}>
          <h3 className={styles.heading}>From the map <em>to the battle.</em></h3>
          <figure>
            <Image src="/assets/showcase/world-map.webp" width={1200} height={750}
              alt="The Ironvale world map with Castillo San Felipe selected, showing 44 defenders and 460 in spoils"
              sizes="(min-width: 900px) 52vw, 100vw" />
            <figcaption>Ironvale &nbsp;/&nbsp; World map</figcaption>
          </figure>
          <div className={styles.notes}>
            <h4>How much belongs on the map?</h4>
            <p>We put the troop count beside each fortress so players can compare targets at a glance. This earlier build shows Castillo San Felipe with 44 defenders and 460 in spoils; the live game now has an expanded garrison.</p>
            <p>The details open over the map, keeping the route and nearby threats in view while the player decides whether to attack.</p>
          </div>
        </div>
      </details>
    </section>
  );
}

const publicGames = [
  { title: "Ironvale", genre: "3D strategy", body: "A real-time warband campaign and siege battles across three castles.", href: "https://ironvale-battle-for-the-vale.thony.chatgpt.site/" },
  { title: "Skyswarm", genre: "3D flight arcade", body: "An original arcade flight game set along the Virginia Beach coast.", href: "https://skyswarm-flight.thony.chatgpt.site/" },
  { title: "Colattao Dash", genre: "Branded runner", body: "A coffee-house adventure built for guests on their phones.", href: "https://colattao-dash.thony.chatgpt.site/" },
  { title: "Bodega Dash", genre: "Branded runner", body: "A Virginia Beach café runner with two location editions.", href: "https://bodega-boulevard-arcade.thony.chatgpt.site/" },
  { title: "Maracaibo Street Football", genre: "Restaurant demo", body: "A three-a-side arcade football match designed for a restaurant menu experience.", href: "https://finacalleos.com/play/maracaibo-street-football" },
];

const developmentGames = [
  { title: "Fina · Vesper", genre: "Fantasy action", body: "Third-person aerial action, swordplay and a cinematic story." },
  { title: "Good vs Evil", genre: "Fighting game", body: "Opposing champions, transformations and a duel-based campaign." },
  { title: "The Eighth Bell", genre: "3D fighting game", body: "A clocktower adventure with a series of increasingly challenging duels." },
  { title: "Sunset Rush", genre: "Arcade racing", body: "Pixel-art racing through coastal roads, neon traffic and desert tracks." },
  { title: "Colattao · The Last Drop", genre: "Coffee arcade", body: "A winding counter, pastries to dodge and coffee to keep." },
  { title: "Room Breaker", genre: "Phone game experiment", body: "A room-smashing playtest exploring interactive mobile spaces." },
  { title: "Night Shift Maze", genre: "Maze arcade", body: "Collect coffee beans and outmaneuver obstacles across three café mazes." },
  { title: "Boardwalk Breakaway", genre: "Arcade experiments", body: "Two Virginia Beach experiments: a kart racer and a seaside runner." },
  { title: "City Dash: Virginia Beach", genre: "City runner", body: "An Oceanfront runner prototype inspired by local scenery." },
  { title: "Escape the Bomb", genre: "3D game development", body: "An early game environment and gameplay prototype; not a public release." },
];

function GamesShowcase() {
  return (
    <section tabIndex={-1} id="games" className={styles.catalogue} aria-labelledby="catalogue-title">
      <p className={styles.label}>Fina Calle <span>/</span> Game studio</p>
      <h2 id="catalogue-title" className={styles.heading}>Our games.<em>Play and explore.</em></h2>
      <p className={styles.lead}>Original games for local businesses, and experimental worlds built in our studio.</p>
      <h3 className={styles.catalogueGroup}>Playable releases</h3>
      <ul className={styles.gameGrid}>
        {publicGames.map((game) => (
          <li key={game.title} className={styles.gameCard}>
            <p className={styles.label}>{game.genre}</p>
            <h4>{game.title}</h4>
            <p className={styles.gameDescription}>{game.body}</p>
            <ExternalLink href={game.href}>Play {game.title}</ExternalLink>
          </li>
        ))}
        <li className={styles.gameCard} lang="es">
          <p className={styles.label}>Aventura educativa · Español</p>
          <h4 translate="no">El Reino de los Cristales</h4>
          <p className={styles.gameDescription}>Practica matemáticas y más con Lúa en 216 misiones para tercero de primaria.</p>
          <Link className={styles.row} href="/es/reino-de-los-cristales">
            Explorar El Reino de los Cristales <ArrowUpRight aria-hidden="true" />
          </Link>
        </li>
      </ul>
      <h3 className={styles.catalogueGroup}>In development</h3>
      <p className={styles.catalogueNote}>A look at what we’re working on. These builds are not open for public play yet.</p>
      <ul className={styles.gameGrid}>
        {developmentGames.map((game) => (
          <li key={game.title} className={styles.gameCard}>
            <p className={styles.label}>{game.genre}</p>
            <h4>{game.title}</h4>
            <p className={styles.gameDescription}>{game.body}</p>
            <span className={styles.gameBadge}>Work in progress</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Restaurants() {
  return (
    <section tabIndex={-1} id="restaurants" className={styles.restaurant} aria-labelledby="restaurant-title">
      <div className={styles.menuIntro}>
        <p className={styles.label}>Interactive demo <span>/</span> QR menus</p>
        <h2 className={styles.heading} id="restaurant-title">Change the menu. <em>Keep the code.</em></h2>
        <p className={styles.lead}>Change the price of a latte.<br />The printed QR stays the same.</p>
      </div>
      <Image src="/assets/showcase/cafe.webp" width={1400} height={965}
        className={styles.cafe} alt="A latte beside a sample Fina Calle table sign"
        sizes="(min-width: 900px) 55vw, 100vw" />
      <MenuDemo />
      <div className={styles.package}>
        <div>
          <h3>Managed restaurant QR menus with a guest game</h3>
          <p>Starting at <strong>$199/month per location.</strong></p>
          <p>Consulting and custom work require a separate written scope.</p>
        </div>
        <Link className={styles.underlined} href="/for-restaurants">
          QR menu pricing and setup <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function ClientWork() {
  return (
    <section tabIndex={-1} id="work" className={styles.work} aria-labelledby="work-title">
      <div>
        <p className={styles.label}>Client work <span>/</span> Virginia Beach</p>
        <h2 id="work-title" className={styles.heading}>Colattao <em>Coffee House.</em></h2>
        <p className={styles.body}>Guests can browse seasonal drinks, jump to a category or leave the café a note from the same menu.</p>
        <p className={styles.label}>Menu traffic <span>/</span> First 30 days</p>
        <dl className={styles.stats}>
          <div><dt>Visitors</dt><dd>2,874</dd></div>
          <div><dt>Page views</dt><dd>4,599</dd></div>
        </dl>
        <Link className={styles.row} href="/case-studies/colattao">
          View the case study <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.clientLinks}>
        <h3 className={styles.label}>Play the café games</h3>
        <ExternalLink href="https://colattao-dash.thony.chatgpt.site/">Colattao Dash</ExternalLink>
        <ExternalLink href="https://bodega-boulevard-arcade.thony.chatgpt.site/">Bodega Dash</ExternalLink>
        <h3 className={styles.label}>Open the live menus</h3>
        <ExternalLink href="https://colattao-cafe-rush.vercel.app/menu">Colattao Coffee House</ExternalLink>
        <ExternalLink href="https://bodegacafe757.com/">Bodega Cafe</ExternalLink>
        <Link className={styles.primary} href="/request-update">
          Discuss a project <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className={`${styles.page} ${display.variable}`} data-motion-root>
      <LandingMotion canvasClassName={styles.dustCanvas} />
      <a href="#main-content" className={styles.skip}>Skip to content</a>
      <HomeNavigation />
      <main id="main-content" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://finacalleos.com/#organization",
              name: "Fina Calle",
              url: "https://finacalleos.com/",
              legalName: "AMMA Ventures LLC",
              alternateName: "Fina Calle OS",
              description,
              areaServed: { "@type": "City", name: "Virginia Beach, Virginia" },
              sameAs: ["https://www.instagram.com/fina_calle/"],
              makesOffer: {
                "@type": "Offer",
                url: "https://finacalleos.com/for-restaurants",
                itemOffered: {
                  "@type": "Service",
                  "@id": "https://finacalleos.com/for-restaurants#service",
                  name: "Managed QR menu and guest game for restaurants and cafés",
                },
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.label}>Virginia Beach, VA <span>/</span> Family-owned</p>
            <h1 id="hero-title">Try what <em>we build.</em></h1>
            <p className={styles.lead}>We build websites, QR menus and games for restaurants and local businesses in Virginia Beach.</p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#highlights">Explore the demos <ArrowDown aria-hidden="true" /></a>
              <Link className={styles.underlined} href="/for-restaurants">
                Restaurant QR menus and pricing <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className={styles.instrument}>
            <div className={styles.orbit} aria-hidden="true" />
            <Image
              src="/assets/fina-calle-os-logo.png"
              alt="Fina Calle OS mechanical crest"
              width={1536}
              height={1536}
              data-dust-source="crest"
              data-dust-next="02"
              data-dust-next-image="proof"
              preload
              sizes="(max-width: 540px) 72vw, (max-width: 900px) 360px, (max-width: 1440px) 34vw, 470px"
            />
          </div>
        </section>

        <Highlights />
        <Ironvale />
        <GamesShowcase />
        <Restaurants />
        <ClientWork />

        <section tabIndex={-1} id="process" className={styles.process} aria-labelledby="process-title">
          <p className={styles.label}>How we work</p>
          <h2 className={styles.heading} id="process-title">Talk. Plan. <em>Build.</em></h2>
          <ol>
            {process.map((item) => (
              <li key={item.step}>
                <span>{item.step}</span>
                <div><h3>{item.title}</h3><p>{item.body}</p></div>
              </li>
            ))}
          </ol>
          <div className={styles.contact}>
            <h3>What needs to work better?</h3>
            <Link href="/request-update" className={styles.primary}>Discuss a project <ArrowUpRight aria-hidden="true" /></Link>
            <Link href="/contact#support" className={styles.underlined}>Existing customer? Get support <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>AMMA Ventures LLC DBA Fina Calle<br />Virginia Beach, Virginia · © 2026</p>
        <ExternalLink href="https://www.instagram.com/fina_calle?igsh=MXUyZjZwODg3a3hjag==">@fina_calle</ExternalLink>
      </footer>
    </div>
  );
}
