import styles from "./bodega-dash-link.module.css";

export const bodegaDashUrls = {
  holland: "https://bodegacafe757.com/site?location=holland",
  boulevard: "https://bodegacafe757.com/site?location=boulevard",
} as const;

type BodegaDashLocation = keyof typeof bodegaDashUrls;

export function BodegaDashLink({ location }: { location: BodegaDashLocation }) {
  return (
    <a className={styles.poster} href={bodegaDashUrls[location]} data-bodega-dash={location}>
      <svg className={styles.art} viewBox="0 0 220 130" aria-hidden="true" focusable="false">
        <circle cx="146" cy="61" r="46" fill="#ffd278" />
        <g fill="#ee795b">
          <path d="M105 78h84l-3 6h-78zM112 90h68l-6 6h-56zM125 103h43l-12 4h-20z" />
        </g>
        <path fill="#321c42" d="M0 115l29-9 16 2 20-6 17 6 26-3 25 8 17-4 20 3 23-8 27 4v22H0z" />
        {/* Open timber fishing pier and dune grasses, not a tropical skyline. */}
        <g fill="#221a35">
          <path d="m87 105 133-13v6L87 110zm6 4 4-1 1 22h-4zm22-2 4-1 1 24h-4zm25-3 4-1 1 27h-4zm28-3 4-1 1 30h-4zm29-3 4-1 1 33h-4z" />
          <path d="m94 104 24 24-2 2-23-22zm23 25 24-25 2 1-23 25zm27-25 28 25-3 1-27-23zm29 25 25-31 3 1-25 31z" />
        </g>
        <g fill="none" stroke="#221a35" strokeWidth="1.8" strokeLinecap="round">
          <path d="m87 102 133-14m-125 13v4m19-6v4m17-6v4m22-6v4m21-6v4m21-6v4m22-6v4" />
          <path d="M115 101V88q0-5 5-5h2m32 14V82q0-6 6-6h2m35 17V76q0-6 6-6h2" />
          <path d="M17 130q-1-12-6-22m16 22q2-17 10-25m-13 25q-1-11-3-17" />
        </g>
        <g fill="#221a35">
          <path d="M11 109q-7-1-6-7 6 0 6 7zm10 5q-6-3-4-8 5 2 4 8zm15-7q-2-7 4-9 1 6-4 9z" />
          <circle cx="122" cy="83" r="1.4" /><circle cx="162" cy="76" r="1.4" /><circle cx="205" cy="70" r="1.4" />
        </g>
        <path fill="#21182f" d="M0 120l23-5 26 4 24-4 24 4 21-4 24 5 26-4 26 5 26-4v13H0z" />
      </svg>
      <span className={styles.copy}>
        <strong>Play Bodega Dash</strong>
        <span>{location === "holland" ? "Holland Road" : "Virginia Beach Boulevard"}</span>
      </span>
      <span className={styles.arrow} aria-hidden="true">→</span>
    </a>
  );
}
