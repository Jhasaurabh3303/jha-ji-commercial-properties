import styles from "./architectural-loader.module.css";

/** Decorative brand reveal. The real page renders underneath immediately. */
export function ArchitecturalLoader({ fallback = false }: { fallback?: boolean }) {
  return (
    <div
      className={fallback ? styles.fallback : styles.intro}
      aria-hidden={fallback ? undefined : true}
      role={fallback ? "status" : undefined}
      aria-label={fallback ? "Loading Jha Ji Commercial Properties" : undefined}
    >
      <span className={styles.corner}>JHA JI / COMMERCIAL</span>
      <span className={styles.cornerRight}>NH–527B</span>
      <div className={styles.art} aria-hidden="true">
        <svg viewBox="0 0 540 205" className={styles.arch} aria-hidden="true" focusable="false">
          <g className={styles.secondary}>
            <path pathLength="1" d="M35 175H505M50 189H490M72 179V195M468 179V195M118 171V22M422 171V22M104 32H436M104 28V36M436 28V36M35 153H505" />
            <path pathLength="1" d="M48 65H96M444 65H492M48 70V60M492 70V60M270 24V38M95 174L43 195M445 174L497 195" />
            <text x="270" y="22" textAnchor="middle">FRONT ELEVATION</text>
          </g>
          <g>
            <path pathLength="1" d="M73 160V91L118 67H422L467 91V160M118 67V160M422 67V160M73 91H467M105 81H435M118 59H422L435 67H105Z" />
            <path pathLength="1" className={styles.base} d="M90 160V102H450V160M90 112H450M162 102V160M234 102V160M306 102V160M378 102V160M73 160H467" />
            <path pathLength="1" className={styles.detail} d="M97 155V119H155V155M169 155V119H227V155M241 155V119H299V155M313 155V119H371V155M385 155V119H443V155" />
            <g className={styles.secondary}>
              <path pathLength="1" d="M97 131H155M97 142H155M169 131H227M169 142H227M241 131H299M241 142H299M313 131H371M313 142H371M385 131H443M385 142H443M126 119V155M198 119V155M270 119V155M342 119V155M414 119V155"/>
            </g>
            <path pathLength="1" className={styles.detail} d="M179 74H361M193 86H347" />
            <path pathLength="1" className={styles.base} d="M60 167H480M48 175H492" />
          </g>
        </svg>
        <div className={styles.logoWrap}><div className={styles.brand}>JHA JI</div></div>
        <div className={styles.sub}>COMMERCIAL PROPERTIES</div>
        <div className={styles.goldline} />
      </div>
      <div className={styles.loc}>BASAULI CHOWK · RAHIKA · MADHUBANI</div>
    </div>
  );
}
