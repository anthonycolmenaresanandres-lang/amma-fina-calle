import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Barlow_Condensed, Bodoni_Moda } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import LeadForm, { OfferLanguageLink } from "./LeadForm";
import { measurementMode } from "@/lib/restaurant-ads/conversions";
import RestaurantPlanTool from "./RestaurantPlanTool";
import styles from "./landing.module.css";

// Both languages describe the same offer in SALES_DEMO_PACKAGE/CORE_OFFER_199.md.
const brand = Barlow_Condensed({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
  variable: "--font-fc-brand",
});

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fc-display",
});

type Locale = "en" | "es";
const origin = "https://finacalleos.com";
const paths = { en: "/for-restaurants", es: "/es/para-restaurantes" };
const minimumUSD = 199;
const prices = {
  en: `$${minimumUSD}/month per location`,
  es: `US$${minimumUSD} al mes por local`,
};

const summaries = {
  en: {
    title: "Restaurant QR menus & guest games in Virginia Beach | Fina Calle",
    description: `We build and host your mobile menu with a guest game. Edit prices without reprinting your QR code after setup. From ${prices.en}.`,
    service: "Managed QR menu and guest game for restaurants and cafés",
    terms: "Your written proposal covers setup, launch timing, update limits and recurring terms before approval.",
    exclusions: "Ordering, payments, checkout and POS integration are excluded. Printing, table-specific service, extra users, training, promotions, analytics reports, consulting and custom work are priced separately.",
    inquiry: "Restaurant name and a reply email or phone are required. An inquiry does not start a subscription or authorize a charge.",
    action: "Request the plan in writing",
  },
  es: {
    title: "Menú QR editable con juego para cafeterías en Virginia Beach | Fina Calle",
    description: `Creamos y alojamos tu menú digital con un juego. Tras la configuración, cambia precios sin reimprimir el código QR. Desde ${prices.es}.`,
    service: "Menú digital con código QR y un juego para restaurantes y cafeterías",
    terms: "Antes de que decidas, recibirás por escrito los detalles de la configuración, los plazos, los límites de los cambios y las condiciones de cobro recurrente.",
    exclusions: "El plan no incluye pedidos, pagos, cobros ni integración con el punto de venta (POS). La impresión, el servicio por mesa, las cuentas adicionales, la capacitación, las promociones, los informes de análisis, la consultoría y el trabajo a medida se cotizan aparte.",
    inquiry: "Necesitamos el nombre del restaurante y un correo o teléfono para responderte. Enviar la solicitud no inicia una suscripción ni autoriza cobros.",
    action: "Solicitar una propuesta por escrito",
  },
};

export function restaurantMetadata(locale: Locale): Metadata {
  const { title, description } = summaries[locale];
  const url = paths[locale];
  return {
    title, description,
    // Don't repeat the landing query on requests for analytics or other pages.
    referrer: "strict-origin",
    alternates: {
      canonical: url,
      languages: { "en-US": paths.en, "es-US": paths.es, "x-default": paths.en },
    },
    openGraph: {
      title, description, url, type: "website", siteName: "Fina Calle", images: ["/og.png"],
      locale: locale === "es" ? "es_US" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_US",
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

const packages = {
  en: [
    {
      title: "Menu setup and hosting",
      body: "We build a branded mobile menu from the content you approve. We host it, support the link and help with routine menu and copy changes within your written scope.",
    },
    {
      title: "A private owner portal",
      body: "We set up one authorized account for your location. Once we verify access and the menu connection, you can edit existing item names, descriptions, prices and availability.",
    },
    {
      title: "Two print-ready QR files",
      body: "One code opens the menu for guests. The other takes authorized staff to owner sign-in. Routine edits keep the same guest link and QR code. Prices printed on paper still need a separate update.",
    },
    {
      title: "One playable game",
      body: "We select and test one existing game for your guests before launch. Custom game artwork and mechanics require a separate proposal.",
    },
  ],
  es: [
    {
      title: "Configuración y alojamiento",
      body: "Creamos un menú para celulares con tu marca y el contenido que apruebes. Incluimos el alojamiento, el soporte del enlace y la ayuda con los cambios habituales del menú y los textos según lo acordado.",
    },
    {
      title: "Un portal privado para tu local",
      body: "Configuramos una cuenta autorizada. Una vez que verifiquemos el acceso y la conexión con tu menú, podrás editar nombres, descripciones, precios y disponibilidad de los platos existentes.",
    },
    {
      title: "Dos códigos QR listos para imprimir",
      body: "Uno abre el menú para tus clientes. El otro lleva al personal autorizado al inicio de sesión. Los cambios habituales conservan el enlace y el QR de tus clientes. Los precios impresos en papel se actualizan por separado.",
    },
    {
      title: "Un juego para tus clientes",
      body: "Seleccionamos un juego de nuestro catálogo y lo probamos antes del lanzamiento. El diseño gráfico y las mecánicas a medida se cotizan por separado.",
    },
  ],
};

const questions = {
  en: [
    ["Can I change a price without reprinting the QR code?", "Yes. After verification, open the owner portal, edit an existing item and save it online. You can also mark a dish sold out during service. Guests see changes when they open or refresh the menu."],
    ["Do my guests need an app?", "They scan the code with their phone and open the menu in a browser. No app download is required."],
    ["When does a managed menu make sense?", "If all you need is a code for a page you already maintain, a QR generator may be enough. Choose the managed plan if you want us to build, host and support the menu and set up a game while you handle everyday edits."],
    ["Can I keep my current POS?", "Yes. The menu runs separately. Keep taking orders and payments through your existing system."],
    ["What about new dishes or photos?", "Tell us which items, photos, categories or layout changes you need so we can include them in your written proposal."],
  ],
  es: [
    ["¿Puedo cambiar un precio sin volver a imprimir el QR?", "Sí. Tras la verificación, entra en el portal, edita un plato existente y guarda el cambio con conexión a internet. También puedes marcar un plato como agotado. Tus clientes verán el cambio al abrir el menú o actualizar la página."],
    ["¿Mis clientes necesitan una aplicación?", "Escanean el código con el celular y abren el menú en el navegador. No necesitan descargar una aplicación."],
    ["¿Cuándo me conviene contratar el servicio?", "Si solo necesitas un código para una página que ya mantienes, podría bastarte un generador de QR. Con este plan creamos, alojamos y mantenemos tu menú, y configuramos un juego. Tú controlas los cambios del día a día."],
    ["¿Puedo seguir usando mi punto de venta?", "Sí. El menú funciona por separado. Sigue gestionando los pedidos y pagos en tu sistema habitual."],
    ["¿Puedo añadir platos o fotos?", "Si necesitas platos nuevos, fotos, categorías o un rediseño, pídenos que los incluyamos en la propuesta."],
  ],
};

export default function RestaurantOffer({ locale }: { locale: Locale }) {
  const measureAds = measurementMode();
  const es = locale === "es";
  const copy = summaries[locale];
  const url = origin + paths[locale];
  const included = packages[locale];
  const proof = [
    {
      href: "https://colattao-cafe-rush.vercel.app/menu",
      label: es ? "Abrir el menú de Colattao Coffee House" : "Open the Colattao Coffee House menu",
      note: es ? "Explora las bebidas y los precios de esta cafetería en Virginia Beach." : "Browse drinks and prices at this Virginia Beach café.",
    },
    {
      href: "https://colattao-dash.thony.chatgpt.site/",
      label: es ? "Probar el juego Colattao Dash" : "Play the Colattao Dash demo",
      note: es ? "Es una demostración. Seleccionamos y probamos el juego de tu local antes del lanzamiento." : "A sample game. We select and test your location’s game before launch.",
    },
    {
      href: origin + "/case-studies/colattao",
      label: es ? "Ver los primeros 30 días de Colattao (en inglés)" : "See Colattao’s first 30 days",
      note: es ? "Vercel registró 2,874 visitantes y 4,599 vistas de página. Estas cifras solo miden tráfico web." : "Vercel recorded 2,874 visitors and 4,599 page views. These figures measure web traffic only.",
    },
  ];

  const [menu, game, study] = proof;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": origin + paths.en + "#service",
    name: copy.service,
    serviceType: copy.service,
    description: copy.description,
    url,
    provider: {
      "@type": "Organization", "@id": origin + "/#organization",
      name: "Fina Calle", url: origin + "/",
    },
    areaServed: { "@type": "City", name: "Virginia Beach, Virginia" },
    subjectOf: { "@type": "Article", url: study.href, name: "Colattao Coffee House menu in Virginia Beach" },
    offers: {
      "@type": "Offer",
      url: url + "#start",
      description: copy.terms,
      priceSpecification: {
        "@type": "UnitPriceSpecification", minPrice: minimumUSD, priceCurrency: "USD",
        unitText: es ? "mes por local" : "month per location",
      },
    },
  };

  return (
    <main lang={locale} className={`${display.variable} ${brand.variable} ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }}
      />
      <RestaurantPlanTool plan={{
        ...service, included, proof, exclusions: copy.exclusions, inquiry: copy.inquiry,
      }} />
      <a className={styles.skip} href="#offer">{es ? "Ir al plan" : "Skip to plan"}</a>
      <header className={styles.masthead}>
        <Link className={styles.brand} href="/" translate="no">
          Fina Calle<span>by AMMA Ventures</span>
        </Link>
        <nav className={styles.links} aria-label={es ? "Ejemplos de Colattao" : "Colattao examples"}>
          <a href={menu.href}>{es ? "Ver menú" : "Live menu"}</a>
          <a href={game.href}>{es ? "Jugar" : "Play the game"}</a>
          <a href={study.href}>{es ? "Caso real" : "Case study"}</a>
        </nav>
        <OfferLanguageLink measureAds={measureAds} href={es ? paths.en : paths.es} lang={es ? "en" : "es"}>
          {es ? "English" : "Español"} <ArrowUpRight aria-hidden="true" />
        </OfferLanguageLink>
      </header>

      <section id="offer" className={styles.hero} tabIndex={-1} aria-labelledby="offer-title">
        <div>
          <p className={styles.kicker}>
            {es ? "Menú QR para restaurantes" : "Restaurant QR menus"} <span aria-hidden="true">/</span> Virginia Beach
          </p>
          <h1 id="offer-title" className={styles.headline}>
            {es ? "Tu menú," : "Your menu,"} <em>{es ? "a un solo escaneo." : "one scan away."}</em>
          </h1>
          <p className={styles.intro}>
            {es
              ? "Creamos y alojamos tu menú digital con un juego para tus clientes. Cuando verifiquemos tu acceso al portal, podrás cambiar precios y marcar platos agotados sin volver a imprimir el código QR."
              : "We build and host your mobile menu with a game for guests. Once we verify your owner portal, you can change prices and mark dishes sold out without reprinting your QR code."}
          </p>
          <p className={styles.price}>{es ? "Desde" : "Starting at"} {prices[locale]}.</p>
          <p className={styles.terms}>
            {es
              ? "Te damos por escrito la configuración, los plazos, los límites de cambios y las condiciones de cobro recurrente. No incluye pedidos, pagos ni integración con el punto de venta (POS)."
              : "We put setup, timing, update limits and recurring terms in writing. Ordering, payments and POS integration are excluded."}
          </p>
          <div className={styles.actions}>
            <a className={styles.cta} href="#start">{copy.action} <ArrowUpRight aria-hidden="true" /></a>
            <a className={styles.textLink} href={game.href}>
              {es ? "Probar el juego" : "Try the game"} <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <a className={styles.photo} href={menu.href}>
          <Image
            fill
            preload
            src="/assets/colattao/colattao-menu-hero-4x5-v1.webp"
            sizes="(max-width: 56rem) 90vw, (max-width: 80rem) 39vw, 495px"
            alt={es ? "Café con leche y pastel de Colattao" : "Colattao latte and pastry"}
          />
          <small>{es ? "Virginia Beach / Ver menú" : "Virginia Beach / Live menu"}</small>
          <strong translate="no">Colattao Coffee House <ArrowUpRight aria-hidden="true" /></strong>
        </a>
      </section>

      <section className={styles.proof} aria-labelledby="proof-title">
        <div>
          <h2 id="proof-title" className={styles.sectionTitle}>{es ? "Los primeros 30 días de Colattao" : "Colattao’s first 30 days"}</h2>
          <p>{es
            ? "Vercel registró 2,874 visitantes y 4,599 vistas de página en el menú de la cafetería."
            : "Vercel recorded 2,874 visitors and 4,599 page views on the café menu."}</p>
        </div>
        <div className={styles.actions}>
          <a className={styles.textLink} href={study.href}>
            {es ? "Ver el estudio en inglés" : "Read the case study"} <ArrowUpRight aria-hidden="true" />
          </a>
          <a className={styles.textLink} href="#details">
            {es ? "Detalles del plan" : "Full plan details"} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="details" className={styles.section} aria-labelledby="included-title">
        <h2 id="included-title" className={styles.sectionTitle}>{es ? "Qué incluye el plan por local" : "What’s included per location"}</h2>
        <div className={styles.grid}>
          {included.map((item) => (
            <article key={item.title} className={styles.item}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemBody}>{item.body}</p>
            </article>
          ))}
        </div>
        <p className={styles.honesty}>{copy.exclusions}</p>
      </section>

      <section className={styles.section} aria-labelledby="questions-title">
        <h2 id="questions-title" className={styles.sectionTitle}>{es ? "Preguntas frecuentes" : "Common questions"}</h2>
        <dl className={styles.questions}>
          {questions[locale].map(([question, answer]) => (
            <div key={question}>
              <dt className={styles.itemTitle}>{question}</dt>
              <dd className={styles.itemBody}>{answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="start" className={styles.section} aria-labelledby="start-title">
        <h2 id="start-title" className={styles.sectionTitle}>{es ? "Solicita una propuesta para tu local" : "Request your restaurant plan"}</h2>
        <p className={styles.lede}>
          {es
            ? "Dinos cómo se llama tu restaurante y dónde podemos responderte. Si ya tienes un menú en línea, puedes compartir el enlace."
            : "Share your restaurant name and a reply email or phone number. If your menu is already online, you can include the link. We’ll review your needs and prepare a written proposal."}
        </p>
        <LeadForm locale={locale} measureAds={measureAds} />
        <p className={styles.lede}>
          {es ? "¿Buscas asesoría para tu negocio? " : "Looking for broader business consulting? "}
          <Link className={styles.proofLink} href="/request-update">{es ? "Solicita una consulta" : "Start a consultation inquiry"}</Link>.
          {es ? " ¿Ya eres cliente? " : " Already a customer? "}
          <Link className={styles.proofLink} href="/contact#support">{es ? "Obtén ayuda" : "Get customer support"}</Link>.
        </p>
      </section>
      <footer className={styles.footer}>
        <span>Fina Calle OS · Virginia Beach</span>
        <span>{es ? "Sin pedidos, pagos ni integración POS" : "No orders · No payments · No POS"}</span>
      </footer>
    </main>
  );
}
