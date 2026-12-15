/**
 * Social links with inline SVG icons.
 *
 * Glyph outlines are Font Awesome Free 6 (CC BY 4.0, credited in Credits),
 * extracted from its fonts into the 512-unit em box. Inlined rather than
 * loading Font Awesome: its stylesheet was render-blocking and, with the two
 * webfonts, ~370 KB for a couple of icons.
 */
const ICONS = {
  x: { width: 512, d: "M389 48H460H389H460L306 224L487 464H345L234 319L107 464H36L201 276L27 48H172L273 181L389 48ZM364 422H404H364H404L151 88H109L364 422Z" },
  github: { width: 496, d: "M166 397Q165 401 161 401Q155 401 155 397Q156 394 160 394Q165 394 166 397ZM135 393Q134 396 139 398Q144 399 145 396Q146 392 141 391Q136 390 135 393ZM179 391Q174 392 174 396Q175 399 180 399Q185 397 185 394Q184 391 179 391ZM245 8Q138 10 70 78Q2 146 0 252Q1 337 47 401Q93 465 170 491Q188 492 187 479Q187 475 187 464Q187 441 187 418Q185 418 168 420Q150 421 130 416Q110 410 102 388Q102 386 94 372Q86 359 74 351Q72 350 66 343Q59 337 76 336Q77 335 90 340Q103 344 114 362Q132 389 153 389Q175 389 187 383Q191 359 203 349Q159 347 126 327Q93 308 91 238Q91 218 97 205Q102 192 114 180Q112 174 110 156Q108 138 117 112Q135 109 159 123Q184 136 186 139Q186 139 186 139Q216 130 249 130Q281 130 312 139Q312 138 325 130Q337 122 353 116Q369 109 381 112Q390 138 388 156Q386 174 383 180Q395 192 402 205Q409 218 409 238Q408 286 392 309Q375 331 349 339Q323 347 294 349Q310 360 311 395Q311 432 311 461Q311 474 311 479Q310 492 328 491Q404 465 450 401Q495 337 496 252Q495 182 462 127Q428 72 372 40Q315 9 245 8ZM97 353Q95 355 98 358Q101 361 103 359Q105 357 102 354Q100 351 97 353ZM86 345Q86 347 89 349Q92 350 93 348Q94 346 91 344Q88 343 86 345ZM119 380Q117 383 120 387Q124 390 127 388Q128 385 125 381Q121 378 119 380ZM107 366Q105 368 107 372Q110 375 113 374Q115 372 113 368Q110 364 107 366Z" },
  linkedin: { width: 448, d: "M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-22.8 41.7-37.6 69.1-37.6 92.4 0 109.4 60.8 109.4 139.8V448z" },
} as const;

type IconName = keyof typeof ICONS;

export const SOCIAL_LINKS: readonly { href: string; label: string; icon: IconName }[] = [
  { href: "https://github.com/stefan123-physics", label: "GitHub", icon: "github" },
  { href: "https://x.com/stefan_physics", label: "X", icon: "x" },
  { href: "https://www.linkedin.com/in/stefan-raimon-baudoin/", label: "LinkedIn", icon: "linkedin" },
];

const ICON_REM = 1.35;

function Icon({ name }: { name: IconName }) {
  const { width, d } = ICONS[name];
  return (
    <svg
      viewBox={`0 0 ${width} 512`}
      style={{ height: `${ICON_REM}rem`, width: `${((ICON_REM * width) / 512).toFixed(3)}rem` }}
      className={`social-svg social-${name}`}
      aria-hidden
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

export function SocialIcons() {
  return (
    <ul className="social-icons" aria-label="Social links">
      {SOCIAL_LINKS.map(({ href, label, icon }) => (
        <li key={href}>
          <a href={href} className="icon" target="_blank" rel="noopener noreferrer" aria-label={label}>
            <Icon name={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
