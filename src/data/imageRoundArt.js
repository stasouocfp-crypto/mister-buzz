// Crisp, high-contrast procedural SVG artwork for the progressive-unblur Image Round.
// Each item loads instantly offline and scales cleanly on TV and mobile screens.

export function getImageRoundSvg(artId) {
  const scenes = {
    eiffel: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e2d6e"/>
            <stop offset="65%" stop-color="#d46aa3"/>
            <stop offset="100%" stop-color="#ffb86c"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#sky)"/>
        <circle cx="320" cy="70" r="28" fill="#ffe49e" opacity="0.9"/>
        <ellipse cx="90" cy="60" rx="45" ry="12" fill="#ffffff" opacity="0.22"/>
        <ellipse cx="260" cy="48" rx="52" ry="10" fill="#ffffff" opacity="0.18"/>
        <rect y="218" width="400" height="42" fill="#233b2e"/>
        <rect y="214" width="400" height="8" fill="#3a6b4f"/>
        <path d="M138 220 Q168 180 185 110 L195 36 L200 18 L205 36 L215 110 Q232 180 262 220 L234 220 Q218 182 200 182 Q182 182 166 220 Z" fill="#2c2538"/>
        <rect x="172" y="138" width="56" height="8" rx="2" fill="#463a59"/>
        <rect x="184" y="88" width="32" height="6" rx="2" fill="#463a59"/>
        <path d="M150 220 Q200 165 250 220" fill="none" stroke="#ffdf8e" stroke-width="3" opacity="0.55"/>
        <circle cx="200" cy="18" r="4" fill="#fff2a8"/>
        <rect x="30" y="190" width="60" height="30" fill="#251d33"/>
        <rect x="310" y="182" width="70" height="38" fill="#251d33"/>
        <rect x="42" y="200" width="8" height="8" fill="#ffd97a"/>
        <rect x="64" y="200" width="8" height="8" fill="#ffd97a"/>
        <rect x="325" y="194" width="9" height="9" fill="#ffd97a"/>
        <rect x="348" y="194" width="9" height="9" fill="#ffd97a"/>
      </svg>`,

    parthenon: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1966c4"/>
            <stop offset="70%" stop-color="#5cc6ff"/>
            <stop offset="100%" stop-color="#cdeeff"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#gsky)"/>
        <circle cx="66" cy="54" r="24" fill="#ffe66d"/>
        <path d="M0 205 Q100 175 200 182 Q310 186 400 200 L400 260 L0 260 Z" fill="#8b7a68"/>
        <path d="M55 200 L345 200 L345 212 L55 212 Z" fill="#d9cbb8"/>
        <rect x="70" y="188" width="260" height="12" fill="#efe4d4"/>
        <polygon points="62,92 200,38 338,92" fill="#f3e9db" stroke="#c8b69e" stroke-width="3"/>
        <polygon points="82,88 200,48 318,88" fill="#dfd0bc"/>
        <rect x="72" y="92" width="256" height="14" fill="#efe4d4"/>
        <g fill="#f7efe3" stroke="#cbb8a1" stroke-width="2">
          <rect x="86" y="106" width="18" height="82"/>
          <rect x="120" y="106" width="18" height="82"/>
          <rect x="154" y="106" width="18" height="82"/>
          <rect x="191" y="106" width="18" height="82"/>
          <rect x="228" y="106" width="18" height="82"/>
          <rect x="262" y="106" width="18" height="82"/>
          <rect x="296" y="106" width="18" height="82"/>
        </g>
        <path d="M0 226 Q110 212 220 228 Q320 242 400 220 L400 260 L0 260 Z" fill="#5e6b4f"/>
      </svg>`,

    japan_flag: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#1b2640"/>
        <rect x="52" y="34" width="296" height="192" rx="14" fill="#ffffff" stroke="#d9e0ea" stroke-width="4"/>
        <circle cx="200" cy="130" r="60" fill="#bc002d"/>
      </svg>`,

    saturn: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#0d0d2b"/>
        <g fill="#ffffff">
          <circle cx="42" cy="40" r="2"/><circle cx="110" cy="78" r="1.5"/><circle cx="330" cy="52" r="2.2"/>
          <circle cx="360" cy="110" r="1.4"/><circle cx="80" cy="210" r="2"/><circle cx="290" cy="220" r="1.8"/>
          <circle cx="190" cy="26" r="1.5"/><circle cx="24" cy="140" r="1.5"/><circle cx="350" cy="200" r="2"/>
        </g>
        <ellipse cx="200" cy="136" rx="150" ry="38" fill="none" stroke="#e2b87b" stroke-width="18" opacity="0.55" transform="rotate(-14 200 136)"/>
        <ellipse cx="200" cy="136" rx="126" ry="29" fill="none" stroke="#ffe1a8" stroke-width="8" opacity="0.7" transform="rotate(-14 200 136)"/>
        <defs>
          <radialGradient id="sat" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#ffe7ad"/>
            <stop offset="65%" stop-color="#d9a15c"/>
            <stop offset="100%" stop-color="#87582a"/>
          </radialGradient>
        </defs>
        <circle cx="200" cy="134" r="66" fill="url(#sat)"/>
        <path d="M138 118 Q200 100 262 118" fill="none" stroke="#b87e3c" stroke-width="9" opacity="0.6"/>
        <path d="M136 144 Q200 128 264 144" fill="none" stroke="#f5d292" stroke-width="8" opacity="0.5"/>
        <path d="M52 168 A150 38 -14 0 0 348 104" fill="none" stroke="#f5cf8f" stroke-width="16" opacity="0.9"/>
        <path d="M74 162 A126 29 -14 0 0 326 110" fill="none" stroke="#b5834a" stroke-width="6" opacity="0.75"/>
      </svg>`,

    brazil_flag: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#102138"/>
        <rect x="44" y="32" width="312" height="196" rx="12" fill="#009c3b"/>
        <polygon points="200,52 332,130 200,208 68,130" fill="#ffdf00"/>
        <circle cx="200" cy="130" r="46" fill="#002776"/>
        <path d="M156 122 Q204 106 244 134" fill="none" stroke="#ffffff" stroke-width="10"/>
      </svg>`,

    pyramids: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ff8c42"/>
            <stop offset="65%" stop-color="#ffd275"/>
            <stop offset="100%" stop-color="#fff1b8"/>
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#dsky)"/>
        <circle cx="315" cy="70" r="30" fill="#fff7d1"/>
        <rect y="185" width="400" height="75" fill="#d9a152"/>
        <polygon points="100,192 190,62 280,192" fill="#c98e3d"/>
        <polygon points="190,62 280,192 205,192" fill="#9c6724"/>
        <polygon points="220,198 292,100 364,198" fill="#d49a4a"/>
        <polygon points="292,100 364,198 302,198" fill="#a87028"/>
        <polygon points="36,198 92,126 148,198" fill="#dfb063"/>
        <polygon points="92,126 148,198 98,198" fill="#b37f36"/>
        <path d="M0 218 Q130 202 250 220 Q340 232 400 212 L400 260 L0 260 Z" fill="#c48a3b"/>
      </svg>`,

    colosseum: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#4aa8e8"/>
        <rect y="198" width="400" height="62" fill="#6b8f54"/>
        <path d="M50 204 L50 112 Q52 94 74 92 L245 78 Q290 78 330 112 L348 134 L348 204 Z" fill="#e6cfa8" stroke="#b5986e" stroke-width="3"/>
        <path d="M245 78 Q290 78 330 112 L348 134 L348 204 L268 204 L268 92 Z" fill="#c7ac82"/>
        <g fill="#42362a">
          <rect x="74" y="160" width="22" height="36" rx="11"/>
          <rect x="112" y="160" width="22" height="36" rx="11"/>
          <rect x="150" y="160" width="22" height="36" rx="11"/>
          <rect x="188" y="160" width="22" height="36" rx="11"/>
          <rect x="226" y="160" width="22" height="36" rx="11"/>
          <rect x="282" y="160" width="20" height="36" rx="10"/>
          <rect x="74" y="114" width="22" height="32" rx="11"/>
          <rect x="112" y="114" width="22" height="32" rx="11"/>
          <rect x="150" y="114" width="22" height="32" rx="11"/>
          <rect x="188" y="114" width="22" height="32" rx="11"/>
          <rect x="226" y="114" width="22" height="32" rx="11"/>
        </g>
        <rect x="50" y="148" width="298" height="6" fill="#c9ae85"/>
      </svg>`,

    guitar: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bgG" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#3a1e6e"/>
            <stop offset="100%" stop-color="#140c29"/>
          </radialGradient>
        </defs>
        <rect width="400" height="260" fill="url(#bgG)"/>
        <g transform="rotate(-32 200 130)">
          <rect x="188" y="28" width="24" height="118" rx="4" fill="#5e3a20"/>
          <rect x="182" y="10" width="36" height="28" rx="6" fill="#3f2412"/>
          <circle cx="176" cy="20" r="4" fill="#e5e7eb"/>
          <circle cx="176" cy="30" r="4" fill="#e5e7eb"/>
          <circle cx="224" cy="20" r="4" fill="#e5e7eb"/>
          <circle cx="224" cy="30" r="4" fill="#e5e7eb"/>
          <ellipse cx="200" cy="158" rx="48" ry="38" fill="#d97b32"/>
          <ellipse cx="200" cy="202" rx="64" ry="48" fill="#c46622"/>
          <circle cx="200" cy="164" r="21" fill="#2e180c" stroke="#f5d292" stroke-width="4"/>
          <rect x="176" y="206" width="48" height="10" rx="3" fill="#3b2010"/>
          <line x1="194" y1="24" x2="194" y2="210" stroke="#fef3c7" stroke-width="1.5"/>
          <line x1="200" y1="24" x2="200" y2="210" stroke="#fef3c7" stroke-width="1.5"/>
          <line x1="206" y1="24" x2="206" y2="210" stroke="#fef3c7" stroke-width="1.5"/>
        </g>
      </svg>`,

    basketball: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#1a2645"/>
        <rect y="195" width="400" height="65" fill="#c88d52"/>
        <circle cx="200" cy="126" r="78" fill="#eb6c28" stroke="#2e160a" stroke-width="5"/>
        <line x1="122" y1="126" x2="278" y2="126" stroke="#2e160a" stroke-width="5"/>
        <line x1="200" y1="48" x2="200" y2="204" stroke="#2e160a" stroke-width="5"/>
        <path d="M148 68 Q186 126 148 184" fill="none" stroke="#2e160a" stroke-width="5"/>
        <path d="M252 68 Q214 126 252 184" fill="none" stroke="#2e160a" stroke-width="5"/>
      </svg>`,

    santorini: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#2998e8"/>
        <rect y="176" width="400" height="84" fill="#1255a8"/>
        <rect x="64" y="138" width="90" height="58" fill="#f7f9fc"/>
        <rect x="130" y="118" width="120" height="78" fill="#ffffff"/>
        <rect x="236" y="146" width="98" height="52" fill="#f1f5fa"/>
        <path d="M150 118 A40 38 0 0 1 230 118 Z" fill="#1360d4"/>
        <rect x="187" y="64" width="6" height="18" fill="#1360d4"/>
        <rect x="181" y="70" width="18" height="5" fill="#1360d4"/>
        <rect x="268" y="112" width="38" height="34" fill="#ffffff"/>
        <path d="M268 112 A19 18 0 0 1 306 112 Z" fill="#1d74e8"/>
        <rect x="86" y="156" width="18" height="24" rx="9" fill="#1c68c9"/>
        <rect x="176" y="146" width="28" height="32" rx="14" fill="#1c68c9"/>
        <circle cx="332" cy="54" r="22" fill="#ffe66d"/>
      </svg>`,

    pizza: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#2b173a"/>
        <circle cx="200" cy="130" r="98" fill="#d9944e"/>
        <circle cx="200" cy="130" r="82" fill="#d63a2a"/>
        <circle cx="200" cy="130" r="72" fill="#ffd15c"/>
        <g fill="#b82520">
          <circle cx="170" cy="96" r="14"/><circle cx="232" cy="102" r="13"/>
          <circle cx="200" cy="138" r="14"/><circle cx="164" cy="158" r="12"/>
          <circle cx="240" cy="158" r="13"/>
        </g>
        <g fill="#2e8f48">
          <ellipse cx="198" cy="90" rx="8" ry="5" transform="rotate(20 198 90)"/>
          <ellipse cx="222" cy="128" rx="8" ry="5" transform="rotate(-30 222 128)"/>
          <ellipse cx="182" cy="130" rx="8" ry="5" transform="rotate(40 182 130)"/>
          <ellipse cx="206" cy="172" rx="8" ry="5"/>
        </g>
        <g fill="#222026">
          <circle cx="152" cy="124" r="5"/><circle cx="252" cy="126" r="5"/><circle cx="212" cy="112" r="4"/>
        </g>
      </svg>`,

    bigben: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="260" fill="#526a8f"/>
        <rect y="200" width="400" height="60" fill="#2e3b4f"/>
        <rect x="160" y="92" width="80" height="128" fill="#cfa96f" stroke="#997743" stroke-width="3"/>
        <polygon points="154,92 200,18 246,92" fill="#324152"/>
        <rect x="197" y="4" width="6" height="18" fill="#e5c878"/>
        <rect x="168" y="102" width="64" height="64" rx="6" fill="#fff8e0" stroke="#7d6131" stroke-width="4"/>
        <circle cx="200" cy="134" r="24" fill="#ffffff" stroke="#3c4654" stroke-width="4"/>
        <line x1="200" y1="134" x2="200" y2="116" stroke="#222" stroke-width="4" stroke-linecap="round"/>
        <line x1="200" y1="134" x2="214" y2="134" stroke="#222" stroke-width="3" stroke-linecap="round"/>
        <rect x="174" y="178" width="12" height="22" fill="#7d6131"/>
        <rect x="194" y="178" width="12" height="22" fill="#7d6131"/>
        <rect x="214" y="178" width="12" height="22" fill="#7d6131"/>
      </svg>`
  };

  return scenes[artId] || scenes.eiffel;
}
