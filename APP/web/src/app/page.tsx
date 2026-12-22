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
const description = "Try the games and QR menus we build for local businesses. Explore Ironvale, change a sample menu and see our work for Virginia Beach cafés.";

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
            <p>We put the troop count beside each fortress so players can compare targets at a glance. Selecting Castillo San Felipe reveals 44 defenders and 460 in spoils.</p>
            <p>The details open over the map, keeping the route and nearby threats in view while the player decides whether to attack.</p>
          </div>
        </div>
      </details>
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
          <h3>Restaurant menus</h3>
          <p>Starting at <strong>$199/month per location.</strong></p>
          <p>Consulting and custom work require a separate written scope.</p>
        </div>
        <Link className={styles.underlined} href="/for-restaurants">
          See packages <ArrowUpRight aria-hidden="true" />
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
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.label}>Virginia Beach, VA <span>/</span> Family-owned</p>
            <h1 id="hero-title">Try what <em>we build.</em></h1>
            <p className={styles.lead}>We build websites, QR menus and games for local businesses.</p>
            <a className={styles.primary} href="#demos">Explore the demos <ArrowDown aria-hidden="true" /></a>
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
              sizes="(max-width: 540px) 72vw, (max-width: 900px) 360px, (max-width: 1440px) 39vw, 556px"
            />
          </div>
          <Link className={styles.underlined} href="/request-update">
            Discuss a project <ArrowUpRight aria-hidden="true" />
          </Link>
        </section>

        <Ironvale />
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
