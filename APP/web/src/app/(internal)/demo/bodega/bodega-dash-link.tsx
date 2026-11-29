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
        <path fill="#221a35" d="M108 126c4-20 16-47 32-67-3 22-12 46-15 67zm31-67c-8-12-32-17-53-5 20-3 33-1 44 8-14-4-31-1-43 11 17-6 30-6 44-5-8 3-18 11-24 25 12-10 22-14 31-20 8 1 16 7 24 19-2-15-7-23-14-27 15-4 29-2 46 6-9-14-27-20-45-12 10-10 22-14 40-14-20-8-42-4-50 14zM179 126c4-14 7-24 10-41 3 17 3 29 2 41zm10-41c-6-9-16-12-29-11 12 4 18 8 22 14-9-5-19-3-29 3 12-1 21-1 30 2-4 4-8 10-9 17 7-7 12-12 17-15 7 1 12 6 17 12-2-9-6-14-12-18 8-3 16-2 24 1-8-8-18-10-27-4 4-6 11-11 20-12-10-3-20 0-24 11z" />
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
