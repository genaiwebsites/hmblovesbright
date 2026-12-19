/**
 * Side-profile illustration of Kolkata's iconic Hindustan Ambassador yellow taxi,
 * carrying bundled HMB steel pipes on a strapped roof carrier.
 *
 * Designed for viewBox 0 0 320 150 with wheel centers at (70, 116) and (252, 116)
 * and headlamp at (294, 83) so scroll-driven wheel rotation and night beams align.
 */
export function KolkataTaxi({ wheel }: { wheel: (el: SVGGElement | null, i: number) => void }) {
  return (
    <svg viewBox="0 0 320 150" className="size-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="taxi-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff14d" />
          <stop offset="48%" stopColor="#fbe80f" />
          <stop offset="100%" stopColor="#e2c805" />
        </linearGradient>
        <linearGradient id="taxi-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#dce5ea" />
          <stop offset="100%" stopColor="#c5d2da" />
        </linearGradient>
        <linearGradient id="taxi-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#d8dde3" />
          <stop offset="100%" stopColor="#9aa2ac" />
        </linearGradient>
        <linearGradient id="taxi-pipe-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6f8fa" />
          <stop offset="55%" stopColor="#cfd5dc" />
          <stop offset="100%" stopColor="#8f97a1" />
        </linearGradient>
        <linearGradient id="taxi-pipe-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e6eaef" />
          <stop offset="55%" stopColor="#b8c0c8" />
          <stop offset="100%" stopColor="#7a828c" />
        </linearGradient>
        <radialGradient id="taxi-hubcap" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#dce0e5" />
          <stop offset="100%" stopColor="#9ea5af" />
        </radialGradient>
        <clipPath id="taxi-greenhouse">
          <path d="M96 67 C107 49 121 43 142 43 H152 V67 Z M160 43 H178 C196 43 210 50 220 67 H160 Z" />
        </clipPath>
      </defs>

      {/* Subtle ground shadow beneath chassis */}
      <ellipse cx="160" cy="139" rx="138" ry="4.5" fill="#121110" opacity="0.28" />

      {/* Roof luggage carrier & HMB steel pipes delivery */}
      <g>
        {/* Carrier feet clamping onto roof rain gutter */}
        <g stroke="#121110" strokeWidth="2.4" strokeLinecap="round">
          <path d="M105 32 L102 39" />
          <path d="M134 32 L133 34.5" />
          <path d="M188 32 L189 34.5" />
          <path d="M214 32 L217 39" />
        </g>

        {/* Tubular steel roof rack frame */}
        <rect x="94" y="29" width="132" height="3.5" rx="1.75" fill="#2a2825" stroke="#121110" strokeWidth="1.5" />
        <path d="M96 29 V22 H224 V29" fill="none" stroke="#121110" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Bundled HMB steel pipes (lower pair + upper pipe) */}
        <g stroke="#121110" strokeWidth="2" strokeLinejoin="round">
          {/* Back/lower pipe */}
          <rect x="52" y="19" width="218" height="8" rx="3" fill="url(#taxi-pipe-2)" />
          {/* Front/lower pipe */}
          <rect x="46" y="14" width="228" height="8" rx="3" fill="url(#taxi-pipe-1)" />
          {/* Top pipe */}
          <rect x="56" y="7.5" width="210" height="8" rx="3" fill="url(#taxi-pipe-1)" />
        </g>

        {/* Hollow pipe bore details on right end */}
        <g fill="#2d2b28">
          <ellipse cx="268.5" cy="23" rx="1.4" ry="2.2" />
          <ellipse cx="272.5" cy="18" rx="1.4" ry="2.2" />
          <ellipse cx="264.5" cy="11.5" rx="1.4" ry="2.2" />
        </g>

        {/* Orange woven ratchet straps securing pipes to the carrier */}
        {[114, 206].map((sx) => (
          <g key={sx}>
            <rect x={sx - 2.5} y="6.5" width="5" height="26.5" rx="1" fill="#ef6c1f" stroke="#121110" strokeWidth="1.5" />
            <rect x={sx - 3.5} y="22.5" width="7" height="4" rx="0.8" fill="#121110" />
          </g>
        ))}
      </g>

      {/* Main Hindustan Ambassador body shell */}
      <path
        d="M16 109
           C13 96 15 80 28 75
           C46 69 68 67 84 66
           C98 44 114 34 142 34
           H180
           C206 34 221 44 235 65
           C259 66 286 70 298 81
           C304 87 305 98 302 109
           H279
           A28 28 0 0 0 225 109
           H97
           A28 28 0 0 0 43 109
           Z"
        fill="url(#taxi-body)"
        stroke="#121110"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Recessed dark wheel wells */}
      <path d="M43 109 A28 28 0 0 1 97 109 L94 116 H46 Z" fill="#141311" />
      <path d="M225 109 A28 28 0 0 1 279 109 L276 116 H228 Z" fill="#141311" />

      {/* Flared Ambassador wheel-arch lips */}
      <path d="M41 109 A30 30 0 0 1 99 109" fill="none" stroke="#121110" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M223 109 A30 30 0 0 1 281 109" fill="none" stroke="#121110" strokeWidth="2.2" strokeLinecap="round" />

      {/* Body highlights & lower rocker panel shading */}
      <path d="M118 39 C128 36.5 138 36 146 36 H178 C188 36 196 37 204 39.5" fill="none" stroke="#fff799" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      <path d="M242 68.5 C262 69.5 282 72.5 292 78.5" fill="none" stroke="#fff799" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      <path d="M101 105 H221" stroke="#cfb604" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

      {/* Classic Ambassador front fender curve crease */}
      <path d="M236 74 C256 74 275 76.5 290 82" fill="none" stroke="#cfb604" strokeWidth="1.5" strokeLinecap="round" />

      {/* Iconic Kolkata Royal Blue waist stripe */}
      <g>
        <path d="M18 78.5 H287" stroke="#1e3a8a" strokeWidth="7.5" />
        <path d="M18 75 H287" stroke="#3b5cc6" strokeWidth="1" opacity="0.7" />
        <path d="M18 82.2 H287" stroke="#162761" strokeWidth="1" opacity="0.7" />
      </g>

      {/* Roof rain-gutter chrome trim */}
      <path
        d="M86 66.5 C100 45 116 38 142 38 H180 C204 38 219 45 232 66.5"
        fill="none"
        stroke="#121110"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Greenhouse windows with cabin interior silhouettes & glass sheen */}
      <g>
        {/* Window frames & glass base */}
        <path
          d="M96 67 C107 49 121 43 142 43 H152 V67 Z M160 43 H178 C196 43 210 50 220 67 H160 Z"
          fill="url(#taxi-glass)"
          stroke="#121110"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Interior cabin details clipped inside windows */}
        <g clipPath="url(#taxi-greenhouse)">
          {/* Backrests, driver silhouette & steering wheel */}
          <path d="M105 68 L108 55 C109 52.5 114 52.5 115 55 L117 68 Z" fill="#2e2c29" opacity="0.45" />
          <path d="M164 68 L167 54.5 C168 52 174 52 175 54.5 L177 68 Z" fill="#2e2c29" opacity="0.55" />
          {/* Driver cap/head silhouette */}
          <circle cx="171.5" cy="51.2" r="3.8" fill="#262422" opacity="0.45" />
          {/* Steering wheel rim & dashboard */}
          <path d="M196 68 L205 56 M201 54 L209 59" stroke="#1e1d1b" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          {/* Diagonal glass reflection streaks */}
          <path d="M114 40 L102 70 M122 40 L110 70 M184 40 L172 70" stroke="#ffffff" strokeWidth="2.4" opacity="0.55" />
        </g>

        {/* Window outer re-stroke for crisp gasket edges */}
        <path
          d="M96 67 C107 49 121 43 142 43 H152 V67 Z M160 43 H178 C196 43 210 50 220 67 H160 Z"
          fill="none"
          stroke="#121110"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Iconic Ambassador triangular front quarter-light vent bar */}
        <path d="M201 48 L201 67" stroke="#121110" strokeWidth="2" />
        {/* Rear window vertical quarter bar */}
        <path d="M114 48 L112 67" stroke="#121110" strokeWidth="1.6" opacity="0.85" />

        {/* Subtle chrome window sill molding */}
        <path d="M95 67.5 H221" stroke="#e5e8ec" strokeWidth="1.5" />
      </g>

      {/* Door shut lines & body panel seams */}
      <g fill="none" stroke="#121110" strokeWidth="1.7" strokeLinecap="round">
        {/* Rear door cut curving down to the rear wheel arch */}
        <path d="M95 68 L94 82 C93 88 91 92 87 95" />
        {/* B-pillar seam */}
        <path d="M156 42 V108" />
        {/* Front door cut */}
        <path d="M224 66 V107" />
        {/* Bonnet & boot seams */}
        <path d="M235 66 C238 69 240 72 240 75" strokeWidth="1.3" opacity="0.65" />
        <path d="M40 71 C36 74 34 78 34 83" strokeWidth="1.3" opacity="0.65" />
      </g>

      {/* Chrome door handles */}
      {[137, 198].map((hx) => (
        <g key={hx}>
          <rect x={hx} y="71.5" width="11" height="2.8" rx="1.4" fill="url(#taxi-chrome)" stroke="#121110" strokeWidth="1.1" />
        </g>
      ))}

      {/* Classic Ambassador wing mirror on front door */}
      <g>
        <path d="M214 68 L217 62" stroke="#121110" strokeWidth="2" strokeLinecap="round" />
        <rect x="213" y="57.5" width="9" height="5.5" rx="2.2" fill="#242220" stroke="#121110" strokeWidth="1.4" />
        <line x1="215" y1="60.2" x2="219.5" y2="60.2" stroke="#9aa2ac" strokeWidth="1" />
      </g>

      {/* Front fender amber side indicator & subtle TAXI door badge */}
      <rect x="235" y="71.5" width="6" height="3" rx="1.5" fill="#f59e0b" stroke="#121110" strokeWidth="1" />
      <g transform="translate(168 89)">
        <rect x="0" y="0" width="28" height="9" rx="1.8" fill="#121110" />
        <text
          x="14"
          y="6.7"
          textAnchor="middle"
          fill="#fbe80f"
          fontSize="6.2"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="0.9"
        >
          TAXI
        </text>
      </g>

      {/* Rear tail-lamp cluster (red + amber with chrome bezel) */}
      <g>
        <rect x="10" y="77" width="8" height="12" rx="2.5" fill="url(#taxi-chrome)" stroke="#121110" strokeWidth="1.5" />
        <rect x="11.5" y="78.5" width="5" height="6" rx="1.2" fill="#e11d1d" />
        <rect x="11.5" y="84.5" width="5" height="3" rx="0.8" fill="#f59e0b" />
      </g>

      {/* Iconic hooded round Ambassador headlamp */}
      <g>
        {/* Chrome outer pod / eyebrow hood */}
        <path d="M286 77 C293 74.5 301 77 302 84 C302 89 296 92 289 90 Z" fill="url(#taxi-chrome)" stroke="#121110" strokeWidth="1.8" />
        <circle cx="294" cy="83" r="6.2" fill="#fff6d6" stroke="#121110" strokeWidth="1.8" />
        <circle cx="295" cy="82.5" r="3" fill="#ffffff" opacity="0.9" />
        {/* Front amber indicator beneath headlamp */}
        <rect x="293" y="92" width="7" height="3.8" rx="1.6" fill="#f59e0b" stroke="#121110" strokeWidth="1.2" />
      </g>

      {/* Wrap-around chrome front & rear bumpers with black rubber overriders */}
      <g stroke="#121110" strokeWidth="1.8" strokeLinejoin="round">
        {/* Rear bumper + overrider + number plate */}
        <rect x="5" y="103.5" width="32" height="7" rx="3.2" fill="url(#taxi-chrome)" />
        <rect x="16" y="101" width="5.5" height="11" rx="1.8" fill="#1b1917" />
        <rect x="10" y="94" width="14" height="5" rx="1" fill="#121110" />
        <line x1="12.5" y1="96.5" x2="21.5" y2="96.5" stroke="#fbe80f" strokeWidth="1.5" />

        {/* Front bumper + overrider + WB number plate */}
        <rect x="281" y="103.5" width="33" height="7" rx="3.2" fill="url(#taxi-chrome)" />
        <rect x="297" y="101" width="5.5" height="11" rx="1.8" fill="#1b1917" />
        <rect x="289" y="97.5" width="13" height="4.8" rx="1" fill="#121110" />
        <line x1="291.5" y1="99.9" x2="299.5" y2="99.9" stroke="#fbe80f" strokeWidth="1.5" />
      </g>

      {/* Two spinning Ambassador wheels with slotted steel rims & chrome hubcaps */}
      {[70, 252].map((x, i) => (
        <g key={x} transform={`translate(${x} 116)`}>
          <g ref={(el) => wheel(el, i)}>
            {/* Outer tyre, tread edge & sidewall ring so wheel reads clearly on dark asphalt */}
            <circle r="23" fill="#181614" stroke="#3b3733" strokeWidth="1.3" />
            <circle r="18.2" fill="none" stroke="#33302c" strokeWidth="1.4" />
            {/* Painted steel wheel dish */}
            <circle r="14.2" fill="#ece8de" stroke="#121110" strokeWidth="1.5" />
            {/* 6 radial cooling slots so wheel rotation is visibly crisp */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <rect
                key={deg}
                x="-1.3"
                y="-12.6"
                width="2.6"
                height="2.8"
                rx="0.9"
                fill="#121110"
                transform={`rotate(${deg})`}
              />
            ))}
            {/* Domed chrome Ambassador center hubcap */}
            <circle r="8.6" fill="url(#taxi-hubcap)" stroke="#121110" strokeWidth="1.5" />
            <circle r="3.4" fill="none" stroke="#8f97a1" strokeWidth="1.1" />
            {/* Subtle lug bolts for rotational cue */}
            {[0, 90, 180, 270].map((deg) => (
              <circle key={deg} cx="0" cy="-5.8" r="0.9" fill="#55514b" transform={`rotate(${deg})`} />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}
