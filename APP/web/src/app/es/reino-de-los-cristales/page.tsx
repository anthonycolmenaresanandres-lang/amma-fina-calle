import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, ChevronDown, Gem, Pause, Play } from "lucide-react";
import styles from "./page.module.css";

const lilita = localFont({ src: "./LilitaOne.ttf", variable: "--lilita" });
const fredoka = localFont({
  src: [
    { path: "./Fredoka-Medium.ttf", weight: "500" },
    { path: "./Fredoka-Bold.ttf", weight: "700" },
  ],
  variable: "--fredoka",
});

const name = "El Reino de los Cristales";
const url = "https://finacalleos.com/es/reino-de-los-cristales";
const playUrl = "https://reino-de-los-cristales.thony.chatgpt.site/";
const title = "El Reino de los Cristales | Juego para 3.º de primaria";
const description = "Juego de aventuras en español para tercero de primaria. Practica matemáticas, lengua y más con Lúa en 216 misiones. Juega en el navegador sin crear una cuenta.";
const cover = "/assets/cristales/kingdom.webp";
const map = "/assets/cristales/mapa.jpg";
const game = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  "@id": url + "#juego",
  name, url, description,
  inLanguage: "es",
  genre: ["Aventura", "Educación"],
  gamePlatform: "Navegador web",
  educationalLevel: "Tercero de primaria",
  teaches: ["Matemáticas", "Lengua", "Ciencias naturales", "Ciencias sociales", "Inglés"],
  publisher: { "@type": "Organization", "@id": "https://finacalleos.com/#organization", name: "Fina Calle" },
  image: new URL(cover, url).href,
  screenshot: new URL(map, url).href,
  potentialAction: { "@type": "PlayAction", target: playUrl },
};

export const viewport: Viewport = { themeColor: "#192e59" };
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url, type: "website", locale: "es_US", siteName: "Fina Calle Educación",
    images: [{ url: cover, width: 1672, height: 941, alt: "El castillo y la cueva de los cristales" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

function PlayLink() {
  return (
    <a className={styles.play} href={playUrl}>
      <Play size={26} fill="currentColor" aria-hidden="true" /> Jugar ahora
    </a>
  );
}

export default function ReinoDeLosCristales() {
  return (
    <main lang="es" className={`${styles.page} ${lilita.variable} ${fredoka.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(game).replace(/</g, "\\u003c"),
      }} />
      <header className={styles.scene}>
        <picture className={styles.landscape}>
          <source media="(max-aspect-ratio: 4/5)" srcSet="/assets/cristales/kingdom-mobile.webp" />
          <Image src={cover} alt="" width={1672} height={941} unoptimized loading="eager" fetchPriority="high" />
        </picture>
        <nav aria-label="Navegación del juego" className={styles.nav}>
          <Link href="/#games"><ArrowLeft aria-hidden="true" /> <span translate="no">Fina Calle</span></Link>
          <a href="#como-jugar"><BookOpen aria-hidden="true" /> Cómo jugar</a>
        </nav>
        <h1 className={styles.title} translate="no">El Reino de los <span>Cristales</span></h1>
        <label className={styles.motion} title="Pausar la animación de Lúa">
          <input type="checkbox" aria-label="Pausar la animación de Lúa" />
          <Pause size={18} fill="currentColor" aria-hidden="true" />
          <Play size={18} fill="currentColor" aria-hidden="true" />
        </label>
        <div className={styles.start}>
          <Image className={styles.lua} src="/assets/cristales/lua.svg" alt="Lúa" width={190} height={190} unoptimized loading="eager" />
          <PlayLink />
          <p>216 misiones en español para 3.º de primaria</p>
        </div>
      </header>

      <section id="como-jugar" tabIndex={-1} aria-labelledby="explora" className={styles.guide}>
        <div>
          <p className={styles.kicker} translate="no">Fina Calle Educación</p>
          <h2 id="explora">Seis rutas para explorar con Lúa</h2>
          <p>El Reino de los Cristales es un juego de aventuras en español para tercero de primaria.
            Toca un camino o usa las flechas del teclado para mover a Lúa.</p>
          <p>Abre el <strong>Diario</strong> y elige una ruta. Practica matemáticas mientras buscas los seis cristales,
            juega con las palabras en el teatro o aprende inglés en el café. En el huerto, el correo
            y los globos encontrarás misiones de ciencias naturales, ciencias sociales y proyectos.</p>
          <p>Juega en el navegador sin descargar una aplicación ni crear una cuenta. Tu progreso se guarda en este navegador.</p>
        </div>
        <a href={playUrl} className={styles.map}>
          <Image src={map} width={1440} height={900} sizes="(max-width: 860px) 92vw, 600px"
            alt="El mapa del reino con Lúa, el castillo, el teatro y el café" />
          <span><Play size={17} fill="currentColor" aria-hidden="true" /> Entrar al reino</span>
        </a>
      </section>

      <section aria-labelledby="tesoro" className={styles.mission}>
        <p className={styles.kicker}><Gem aria-hidden="true" /> Matemáticas · El tesoro del sótano</p>
        <h2 id="tesoro">¿Cómo llevarías 235 gemas?</h2>
        <p>Cada cofre guarda 100 gemas y cada bolsa guarda 10. Si llenas primero los cofres y después las bolsas, ¿cuántas gemas sueltas te quedan?</p>
        <details>
          <summary>Ver la solución <ChevronDown aria-hidden="true" /></summary>
          <p>Te quedan <strong>5 gemas sueltas</strong>. En 2 cofres llevas 200 gemas y en 3 bolsas llevas otras 30. Entre todas suman 235.</p>
        </details>
        <p>En el Diario, elige <strong>Los seis cristales</strong> para probar esta misión.</p>
        <PlayLink />
      </section>
    </main>
  );
}
