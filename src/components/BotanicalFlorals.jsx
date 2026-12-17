import React from "react";
import flower1 from "../decor/flower1-decoration.webp";
import flower2 from "../decor/flower2-decoration.webp";
/**
 * Sen Bách Diệp (Multi-layered Double Lotus) & Champagne-Gold Foliage cluster.
 * Modeled from the user's top-down double lotus photo: radiating rings of pointed
 * milky-white to lotus-pink petals, ruffled gold-tipped inner stamen-petals, and
 * a central yellow-green lotus seed pod (đài sen).
 */
const RING_OUTER_SEPAL = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
const RING_OUTER_MAIN = [0, 45, 90, 135, 180, 225, 270, 315];
const RING_MID_PETALS = [18, 54, 90, 126, 162, 198, 234, 270, 306, 342];
const RING_INNER_PETALS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const RING_RUFFLE_PETALS = [12, 48, 84, 120, 156, 192, 228, 264, 300, 336];
const STAMEN_RING = Array.from({ length: 18 }, (_, i) => i * 20);

function IvoryGoldRoseCluster({ idPrefix, variant = "dark" }) {
  const petalLight = `lotusLight-${idPrefix}`;
  const petalShade = `lotusShade-${idPrefix}`;
  const petalDeep = `lotusDeep-${idPrefix}`;
  const petalCenter = `lotusCenter-${idPrefix}`;
  const petalRuffle = `lotusRuffle-${idPrefix}`;
  const podGrad = `lotusPod-${idPrefix}`;
  const leafGold = `leafGold-${idPrefix}`;
  const leafGoldDark = `leafGoldDark-${idPrefix}`;

  const outlineColor = variant === "light" ? "#8b6d38" : "#9c7d48";
  const petalOutline = "#b8748d";
  const veinColor = variant === "light" ? "#7a5e2d" : "#a8874f";

  return (
    <svg
      className="rose-svg"
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={petalDeep} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#fbeff3" />
          <stop offset="55%" stopColor="#e59eb7" />
          <stop offset="100%" stopColor="#be587b" />
        </linearGradient>
        <linearGradient id={petalShade} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="62%" stopColor="#f9dce6" />
          <stop offset="100%" stopColor="#de83a3" />
        </linearGradient>
        <linearGradient id={petalLight} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#fbe6ed" />
          <stop offset="100%" stopColor="#ea9fb9" />
        </linearGradient>
        <linearGradient id={petalCenter} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#fff7fa" />
          <stop offset="100%" stopColor="#f3c5d5" />
        </linearGradient>
        <linearGradient id={petalRuffle} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="62%" stopColor="#f9e6ec" />
          <stop offset="88%" stopColor="#f0cfa0" />
          <stop offset="100%" stopColor="#d7a45e" />
        </linearGradient>
        <radialGradient id={podGrad} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#d4db55" />
          <stop offset="65%" stopColor="#a6b52f" />
          <stop offset="100%" stopColor="#77871e" />
        </radialGradient>
        <linearGradient id={leafGold} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5e6c4" />
          <stop offset="50%" stopColor="#cfa96a" />
          <stop offset="100%" stopColor="#946e36" />
        </linearGradient>
        <linearGradient id={leafGoldDark} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#e4cb96" />
          <stop offset="55%" stopColor="#b88e4e" />
          <stop offset="100%" stopColor="#7b5827" />
        </linearGradient>
      </defs>

      {/* Layer 1: Champagne-gold foliage & fine engraved stems */}
      <g className="floral-layer floral-layer--stems">
        {/* Main sweeping gold leaf stems */}
        <path
          d="M52 72 C84 52, 118 46, 152 46"
          stroke={outlineColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M96 58 C126 68, 154 78, 184 82"
          stroke={outlineColor}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M66 64 C54 44, 42 28, 30 16"
          stroke={outlineColor}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M62 128 C60 156, 62 184, 68 206"
          stroke={outlineColor}
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Upper-left small gold leaf */}
        <g transform="translate(48 34) rotate(-32)">
          <path
            d="M0 24 C-14 14, -15 -8, 0 -26 C15 -8, 14 14, 0 24 Z"
            fill={`url(#${leafGold})`}
            stroke={outlineColor}
            strokeWidth="0.95"
          />
          <path
            d="M0 22 L0 -23 M0 8 L-8 -2 M0 2 L8 -8 M0 -6 L-6 -14"
            stroke={veinColor}
            strokeWidth="0.7"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
        </g>

        {/* Top gold leaf */}
        <g transform="translate(86 30) rotate(22)">
          <path
            d="M0 26 C-15 15, -16 -9, 0 -28 C16 -9, 15 15, 0 26 Z"
            fill={`url(#${leafGoldDark})`}
            stroke={outlineColor}
            strokeWidth="0.95"
          />
          <path
            d="M0 24 L0 -25 M0 8 L-8 -3 M0 0 L9 -10 M0 -9 L-6 -17"
            stroke="#f7ebd2"
            strokeWidth="0.65"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
        </g>

        {/* Upper-right reaching gold leaf */}
        <g transform="translate(132 42) rotate(56)">
          <path
            d="M0 28 C-16 16, -17 -10, 0 -30 C17 -10, 16 16, 0 28 Z"
            fill={`url(#${leafGold})`}
            stroke={outlineColor}
            strokeWidth="0.95"
          />
          <path
            d="M0 25 L0 -27 M0 10 L-9 -2 M0 2 L9 -9 M0 -8 L-7 -17"
            stroke={veinColor}
            strokeWidth="0.7"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
        </g>

        {/* Prominent right-extending gold leaf */}
        <g transform="translate(174 82) rotate(86)">
          <path
            d="M0 30 C-17 17, -18 -10, 0 -32 C18 -10, 17 17, 0 30 Z"
            fill={`url(#${leafGold})`}
            stroke={outlineColor}
            strokeWidth="1"
          />
          <path
            d="M0 27 L0 -29 M0 10 L-10 -2 M0 2 L10 -9 M0 -8 L-8 -18 M0 -12 L7 -20"
            stroke={veinColor}
            strokeWidth="0.75"
            strokeOpacity="0.75"
            strokeLinecap="round"
          />
        </g>

        {/* Mid-left tucked matte gold leaf */}
        <g transform="translate(36 82) rotate(-72)">
          <path
            d="M0 25 C-15 14, -16 -9, 0 -27 C16 -9, 15 14, 0 25 Z"
            fill={`url(#${leafGoldDark})`}
            stroke={outlineColor}
            strokeWidth="0.95"
          />
          <path
            d="M0 22 L0 -24 M0 6 L-8 -4 M0 -2 L8 -10"
            stroke="#f7ebd2"
            strokeWidth="0.65"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        </g>

        {/* Lower trailing gold leaves */}
        <g transform="translate(56 172) rotate(-145) scale(0.74)">
          <path
            d="M0 24 C-14 13, -14 -8, 0 -25 C14 -8, 14 13, 0 24 Z"
            fill={`url(#${leafGold})`}
            stroke={outlineColor}
            strokeWidth="1"
          />
          <path
            d="M0 20 L0 -22 M0 4 L-7 -5 M0 -4 L7 -12"
            stroke={veinColor}
            strokeWidth="0.75"
            strokeOpacity="0.7"
          />
        </g>
        <g transform="translate(92 162) rotate(132) scale(0.68)">
          <path
            d="M0 24 C-14 13, -14 -8, 0 -25 C14 -8, 14 13, 0 24 Z"
            fill={`url(#${leafGoldDark})`}
            stroke={outlineColor}
            strokeWidth="1"
          />
          <path
            d="M0 20 L0 -22 M0 4 L-7 -5 M0 -4 L7 -12"
            stroke="#f7ebd2"
            strokeWidth="0.7"
            strokeOpacity="0.6"
          />
        </g>
      </g>

      {/* Layer 2: Sen Bách Diệp Radial Multi-Layered Lotus */}
      <g className="floral-layer floral-layer--primary-bloom">
        <g transform="translate(88 106)">
          {/* Ring 0: Outermost pointed deep-pink sepal petals */}
          {RING_OUTER_SEPAL.map((deg) => (
            <g key={`sep-${deg}`} transform={`rotate(${deg})`}>
              <path
                d="M0 -8 C-16 -22, -19 -44, 0 -62 C19 -44, 16 -22, 0 -8 Z"
                fill={`url(#${petalDeep})`}
                stroke={petalOutline}
                strokeWidth="0.75"
              />
              <path
                d="M0 -14 L0 -56 M-6 -24 C-8 -36, -5 -46, -1 -55 M6 -24 C8 -36, 5 -46, 1 -55"
                stroke="#ab4d6f"
                strokeOpacity="0.28"
                strokeWidth="0.55"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Ring 1: Broad outer pointed white-to-pink lotus petals */}
          {RING_OUTER_MAIN.map((deg) => (
            <g key={`out-${deg}`} transform={`rotate(${deg})`}>
              <path
                d="M0 -6 C-18 -18, -21 -40, 0 -57 C21 -40, 18 -18, 0 -6 Z"
                fill={`url(#${petalShade})`}
                stroke={petalOutline}
                strokeWidth="0.78"
              />
              <path
                d="M0 -12 L0 -52 M-7 -20 C-9 -33, -6 -44, -1 -51 M7 -20 C9 -33, 6 -44, 1 -51"
                stroke="#c97191"
                strokeOpacity="0.26"
                strokeWidth="0.55"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Ring 2: Mid Bách Diệp pointed petals */}
          {RING_MID_PETALS.map((deg) => (
            <g key={`mid-${deg}`} transform={`rotate(${deg})`}>
              <path
                d="M0 -5 C-13 -16, -15 -33, 0 -45 C15 -33, 13 -16, 0 -5 Z"
                fill={`url(#${petalLight})`}
                stroke="#c5829a"
                strokeWidth="0.7"
              />
              <path
                d="M0 -10 L0 -41"
                stroke="#d48aa5"
                strokeOpacity="0.28"
                strokeWidth="0.5"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Ring 3: Dense inner white-blush pointed petals */}
          {RING_INNER_PETALS.map((deg) => (
            <g key={`in-${deg}`} transform={`rotate(${deg})`}>
              <path
                d="M0 -4 C-10 -12, -11 -25, 0 -34 C11 -25, 10 -12, 0 -4 Z"
                fill={`url(#${petalCenter})`}
                stroke="#cf95ab"
                strokeWidth="0.65"
              />
            </g>
          ))}

          {/* Ring 4: Innermost ruffled stamen-petals with subtle warm gold tips */}
          {RING_RUFFLE_PETALS.map((deg) => (
            <g key={`ruf-${deg}`} transform={`rotate(${deg})`}>
              <path
                d="M0 -6 C-6 -12, -7 -19, -2 -23 C-1 -24, 1 -24, 2 -23 C7 -19, 6 -12, 0 -6 Z"
                fill={`url(#${petalRuffle})`}
                stroke="#c89b62"
                strokeWidth="0.6"
              />
            </g>
          ))}

          {/* Ring of delicate golden stamen anthers around the seed pod */}
          {STAMEN_RING.map((deg) => (
            <g key={`st-${deg}`} transform={`rotate(${deg})`}>
              <line
                x1="0"
                y1="-10"
                x2="0"
                y2="-14.5"
                stroke="#e8c766"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
              <circle cx="0" cy="-15" r="1.15" fill="#fff3b0" stroke="#b88824" strokeWidth="0.4" />
            </g>
          ))}

          {/* Central Lotus Seed Pod (Đài sen vàng xanh với hạt sen vàng) */}
          <circle
            cx="0"
            cy="0"
            r="10.2"
            fill={`url(#${podGrad})`}
            stroke="#6e7c18"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="0" r="1.8" fill="#fae570" stroke="#857415" strokeWidth="0.45" />
          <circle cx="0" cy="-5.4" r="1.5" fill="#fae570" stroke="#857415" strokeWidth="0.4" />
          <circle cx="4.7" cy="-2.7" r="1.5" fill="#fae570" stroke="#857415" strokeWidth="0.4" />
          <circle cx="4.7" cy="2.7" r="1.5" fill="#fae570" stroke="#857415" strokeWidth="0.4" />
          <circle cx="0" cy="5.4" r="1.5" fill="#fae570" stroke="#857415" strokeWidth="0.4" />
          <circle cx="-4.7" cy="2.7" r="1.5" fill="#fae570" stroke="#857415" strokeWidth="0.4" />
          <circle cx="-4.7" cy="-2.7" r="1.5" fill="#fae570" stroke="#857415" strokeWidth="0.4" />
        </g>
      </g>

      {/* Layer 3: Delicate Trailing Lotus-Pink & White Buds */}
      <g className="floral-layer floral-layer--inner-bloom">
        {/* Small dainty flower cluster trailing downward-left */}
        <path
          d="M66 156 C58 172, 54 186, 52 198 M66 164 C74 176, 80 186, 84 196 M64 170 C50 180, 44 188, 38 196"
          stroke={outlineColor}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        {/* Tiny lotus-pink & white buds */}
        <g transform="translate(52 200) rotate(-14)">
          <circle cx="0" cy="0" r="4.5" fill={`url(#${petalLight})`} stroke={petalOutline} strokeWidth="0.85" />
          <circle cx="0" cy="0" r="1.6" fill="#ffffff" />
        </g>
        <g transform="translate(84 196) rotate(18)">
          <circle cx="0" cy="0" r="4" fill={`url(#${petalDeep})`} stroke={petalOutline} strokeWidth="0.85" />
          <circle cx="0" cy="0" r="1.4" fill="#ffffff" />
        </g>
        <g transform="translate(38 197) rotate(-25)">
          <circle cx="0" cy="0" r="3.6" fill={`url(#${petalCenter})`} stroke={petalOutline} strokeWidth="0.85" />
        </g>
        <g transform="translate(72 184)">
          <circle cx="0" cy="0" r="3.2" fill={`url(#${petalShade})`} stroke={petalOutline} strokeWidth="0.8" />
        </g>
        <g transform="translate(58 174)">
          <circle cx="0" cy="0" r="3" fill={`url(#${petalDeep})`} stroke={petalOutline} strokeWidth="0.8" />
        </g>
      </g>
    </svg>
  );
}

/**
 * 2-Corner Ivory Garden Rose & Champagne-Gold Leaf image decorations for the cover.
 * top-left uses flower1-decoration.webp; bottom-right uses flower2-decoration.webp.
 */
export function CornerFlower({ position, label }) {
  const flowerSrc = position === "bottom-right" ? flower2 : flower1;

  return (
    <div
      className={`corner-flower corner-flower--${position}`}
      aria-label={label}
      role="img"
    >
      <div className="corner-flower__sway">
        <img
          className="corner-flower__img"
          src={flowerSrc}
          alt=""
          draggable={false}
        />
      </div>
    </div>
  );
}

/**
 * Embossed Gold Wax Seal crest pinned to the downward crescent envelope flap.
 */
export function WaxSealEmblem({ monogram = "K&N" }) {
  return (
    <svg
      className="wax-seal__svg"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="goldWaxGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e8d6ad" />
          <stop offset="50%" stopColor="#b8995e" />
          <stop offset="100%" stopColor="#7f6533" />
        </radialGradient>
      </defs>
      <path
        d="M48 5 C58 5, 65 9, 73 12 C81 16, 88 23, 90 33 C92 42, 91 52, 89 61 C87 71, 80 80, 71 85 C63 90, 54 91, 45 91 C35 90, 26 87, 19 80 C11 73, 7 64, 6 53 C5 43, 6 33, 12 24 C17 16, 26 10, 36 7 C40 6, 44 5, 48 5 Z"
        fill="url(#goldWaxGrad)"
        stroke="#6d5528"
        strokeWidth="1.4"
      />
      <circle
        cx="48"
        cy="48"
        r="32"
        fill="#a3844b"
        fillOpacity="0.35"
        stroke="#f4f0e6"
        strokeWidth="1.2"
        strokeOpacity="0.75"
      />
      <circle
        cx="48"
        cy="48"
        r="27"
        stroke="#5d4720"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeDasharray="2 2.5"
      />
      <path
        d="M27 59 C23 48, 26 37, 34 31 M69 59 C73 48, 70 37, 62 31"
        stroke="#fff6dc"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      <text
        x="48"
        y="53"
        textAnchor="middle"
        fill="#fffaf0"
        fontFamily="Vollkorn, Georgia, serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="0.06em"
      >
        {monogram}
      </text>
    </svg>
  );
}

/**
 * Geometric Double Happiness ("Song Hỷ") emblem drawn in crisp vector geometry
 * for the top center of the opened arched hero.
 */
export function DoubleHappinessCrest() {
  return (
    <svg
      className="songhy-crest"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 14 H28 M18 8 V24 M11 20 H25 M10 28 H26 V35 H10 Z M8 41 H28 M10 47 H26 V56 H10 Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M36 14 H56 M46 8 V24 M39 20 H53 M38 28 H54 V35 H38 Z M36 41 H56 M38 47 H54 V56 H38 Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M26 24 H38 M26 41 H38"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Flanking Ivory Garden Rose & Champagne-Gold sprig beside the arched hero portrait.
 */
export function MenuFlowerSprig({ side = "left" }) {
  return (
    <div className={`menu-sprig menu-sprig--${side}`} aria-hidden="true">
      {/* <div className="menu-sprig__sway">
        <IvoryGoldRoseCluster idPrefix={`hero-${side}`} variant="light" />


      </div> */}


      <img className="menu-sprig__sway_img"
        idPrefix={`hero-${side}`}
        src={flower1}
        alt='flower1'
        loading="lazy"
      />
    </div>
  );
}
