import { Link } from 'react-router-dom'

const RIDGE_PINES = [
  // Far-left forested slope
  { x: 18, y: 204, s: 1.05, c: '#0d4047' },
  { x: 38, y: 194, s: 0.85, c: '#0c3b42' },
  { x: 58, y: 180, s: 1.25, c: '#0b3940' },
  { x: 82, y: 170, s: 0.95, c: '#0e434a' },
  { x: 106, y: 162, s: 1.15, c: '#0b373e' },
  { x: 132, y: 174, s: 0.88, c: '#0c3c43' },
  { x: 158, y: 186, s: 1.0, c: '#0b383f' },
  { x: 190, y: 204, s: 0.78, c: '#0f474e' },
  { x: 224, y: 214, s: 0.68, c: '#114d55' },
  { x: 264, y: 226, s: 0.62, c: '#13545c' },
  // Distant left valley pines
  { x: 392, y: 244, s: 0.56, c: '#155c63' },
  { x: 422, y: 246, s: 0.72, c: '#13555c' },
  { x: 454, y: 248, s: 0.52, c: '#155d65' },
  { x: 504, y: 252, s: 0.6, c: '#12535b' },
  { x: 528, y: 254, s: 0.48, c: '#155d65' },
  // Distant far-right slope
  { x: 1228, y: 186, s: 0.76, c: '#0e434a' },
  { x: 1266, y: 178, s: 0.96, c: '#0c3b42' },
  { x: 1296, y: 172, s: 1.12, c: '#0b363d' },
  { x: 1330, y: 184, s: 0.9, c: '#0c3c43' },
  { x: 1364, y: 174, s: 1.18, c: '#093138' },
  { x: 1396, y: 168, s: 0.98, c: '#0b373e' },
  { x: 1426, y: 184, s: 1.14, c: '#093138' },
]

const FOREGROUND_SHRUBS = [
  { x: 26, y: 260, s: 0.68 },
  { x: 52, y: 262, s: 0.46 },
  { x: 118, y: 258, s: 0.52 },
  { x: 1326, y: 214, s: 0.6 },
  { x: 1368, y: 224, s: 0.74 },
  { x: 1408, y: 234, s: 0.66 },
]

const SKY_MOTES = [
  { x: 245, y: 112, r: 1.2, o: 0.35 },
  { x: 356, y: 84, r: 1.0, o: 0.28 },
  { x: 518, y: 138, r: 1.4, o: 0.32 },
  { x: 642, y: 118, r: 1.1, o: 0.42 },
  { x: 758, y: 96, r: 1.3, o: 0.36 },
  { x: 866, y: 122, r: 1.0, o: 0.3 },
  { x: 1188, y: 74, r: 1.1, o: 0.32 },
  { x: 1324, y: 98, r: 1.3, o: 0.28 },
]

function PineSilhouette({ x, y, s = 1, color = '#0a353c' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <path d="M 0 -54 L -5 -38 L -2 -38 L -10 -24 L -5 -24 L -14 -9 L -8 -9 L -18 8 L 18 8 L 8 -9 L 14 -9 L 5 -24 L 10 -24 L 2 -38 L 5 -38 Z" />
      <rect x="-1.8" y="6" width="3.6" height="10" />
    </g>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative w-full overflow-hidden bg-[#041316] text-teal-50/90 mt-0 -mt-px">
      {/* Seamless atmospheric watercolor mountain & forest horizon */}
      <div className="relative w-full -mb-px leading-none pointer-events-none select-none">
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
          className="block w-full h-[180px] sm:h-[235px] lg:h-[285px]"
        >
          <defs>
            {/* Soft twilight valley glow blooming out of #041316 with zero hard edge */}
            <radialGradient id="dsb-valley-glow" cx="50%" cy="68%" r="44%" fx="50%" fy="68%">
              <stop offset="0%" stopColor="#c7f9f2" stopOpacity="0.28" />
              <stop offset="28%" stopColor="#5eead4" stopOpacity="0.2" />
              <stop offset="62%" stopColor="#155e63" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#041316" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="dsb-tree-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#14b8a6" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#041316" stopOpacity="0" />
            </radialGradient>

                        <linearGradient id="dsb-top-blend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#041316" stopOpacity="1" />
              <stop offset="100%" stopColor="#041316" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="dsb-far-ridge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8ce9e0" stopOpacity="0.34" />
              <stop offset="48%" stopColor="#2a7b80" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#0d3d43" stopOpacity="0.88" />
            </linearGradient>

            <linearGradient id="dsb-mid-ridge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2f858a" stopOpacity="0.58" />
              <stop offset="52%" stopColor="#114b52" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#082e34" stopOpacity="0.98" />
            </linearGradient>

            <linearGradient id="dsb-near-ridge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#175a61" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#0b3a41" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#06282e" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="dsb-valley-mist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#99f6e4" stopOpacity="0" />
              <stop offset="48%" stopColor="#a7f3eb" stopOpacity="0.22" />
              <stop offset="82%" stopColor="#5eead4" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#06252a" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="dsb-hill-front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a3940" />
              <stop offset="32%" stopColor="#072c32" />
              <stop offset="100%" stopColor="#06252a" />
            </linearGradient>

            <linearGradient id="dsb-hill-rim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.06" />
              <stop offset="48%" stopColor="#5eead4" stopOpacity="0.22" />
              <stop offset="72%" stopColor="#99f6e4" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.08" />
            </linearGradient>

            <filter id="dsb-soft-fog" x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>

          {/* Top feather seamlessly dissolving into #041316 */}
          <rect x="0" y="0" width="1440" height="42" fill="url(#dsb-top-blend)" />

          {/* Distant twilight valley bloom */}
          <ellipse cx="670" cy="212" rx="520" ry="150" fill="url(#dsb-valley-glow)" />
          <ellipse cx="1015" cy="148" rx="185" ry="95" fill="url(#dsb-tree-halo)" />

          {/* Tiny soft ambient sky motes */}
          {SKY_MOTES.map((m, idx) => (
            <circle key={idx} cx={m.x} cy={m.y} r={m.r} fill="#a7f3eb" opacity={m.o} />
          ))}

          {/* Mountain Ridge 1 — farthest watercolor peak silhouette */}
          <path
            d="M -20 236 L 48 192 L 122 158 L 194 126 L 266 146 L 348 118 L 430 156 L 516 186 L 608 206 L 688 198 L 768 172 L 850 144 L 942 158 L 1032 122 L 1114 138 L 1208 106 L 1300 138 L 1378 114 L 1460 138 L 1460 315 L -20 315 Z"
            fill="url(#dsb-far-ridge)"
          />

          {/* Mountain Ridge 2 — mid misty range */}
          <path
            d="M -20 220 L 42 184 L 118 142 L 204 172 L 288 158 L 382 188 L 486 216 L 598 228 L 698 212 L 798 182 L 892 146 L 986 168 L 1094 142 L 1190 124 L 1296 154 L 1376 132 L 1460 156 L 1460 315 L -20 315 Z"
            fill="url(#dsb-mid-ridge)"
          />

          {/* Drifting atmospheric valley fog */}
          <g className="footer-mist-drift">
            <rect x="-40" y="168" width="1520" height="106" fill="url(#dsb-valley-mist)" />
            <ellipse cx="560" cy="238" rx="340" ry="30" fill="#99f6e4" opacity="0.12" filter="url(#dsb-soft-fog)" />
            <ellipse cx="890" cy="224" rx="280" ry="26" fill="#5eead4" opacity="0.1" filter="url(#dsb-soft-fog)" />
          </g>

          {/* Mountain Ridge 3 — forested pine slopes flanking the valley */}
          <path
            d="M -20 202 L 48 176 L 116 162 L 182 198 L 254 222 L 348 242 L 456 250 L 570 256 L 690 254 L 832 238 L 964 218 L 1090 204 L 1208 188 L 1298 172 L 1384 166 L 1460 182 L 1460 315 L -20 315 Z"
            fill="url(#dsb-near-ridge)"
          />

          {/* Ridge Pine Trees */}
          <g opacity="0.96">
            {RIDGE_PINES.map((p, idx) => (
              <PineSilhouette key={idx} x={p.x} y={p.y} s={p.s} color={p.c} />
            ))}
          </g>

          {/* Soft lower fog cushion separating background mountains from foreground hill */}
          <rect x="-20" y="218" width="1480" height="62" fill="url(#dsb-valley-mist)" opacity="0.55" />

          {/* Focal Sculpted Tree + Human & Bot Companions on the right hill crest */}
          <g fill="#06282e">
            {/* Gnarled wind-swept hilltop tree rooted at x=1082, y=176 */}
            <path d="M 1072 178 C 1074 160, 1076 144, 1072 126 C 1068 112, 1054 102, 1044 96 L 1048 92 C 1059 99, 1072 106, 1076 116 C 1078 100, 1076 88, 1068 78 L 1074 75 C 1082 86, 1084 100, 1084 118 C 1094 108, 1106 98, 1122 92 L 1125 97 C 1108 105, 1094 118, 1087 132 C 1085 148, 1089 162, 1096 178 Z" />
            <path d="M 1075 114 C 1060 112, 1044 116, 1034 122 L 1032 118 C 1044 111, 1060 107, 1076 109 Z" />
            <path d="M 1085 124 C 1104 120, 1122 122, 1138 128 L 1136 133 C 1120 127, 1102 126, 1085 130 Z" />

            {/* Layered painterly canopy clusters */}
            <ellipse cx="1074" cy="54" rx="28" ry="18" />
            <ellipse cx="1044" cy="64" rx="24" ry="15" />
            <ellipse cx="1102" cy="62" rx="26" ry="16" />
            <ellipse cx="1024" cy="84" rx="22" ry="14" />
            <ellipse cx="1062" cy="78" rx="30" ry="16" />
            <ellipse cx="1116" cy="80" rx="28" ry="15" />
            <ellipse cx="1008" cy="100" rx="18" ry="11" />
            <ellipse cx="1136" cy="96" rx="24" ry="13" />
            <ellipse cx="1038" cy="108" rx="21" ry="10" />
            <ellipse cx="1098" cy="104" rx="26" ry="11" />
            <ellipse cx="1126" cy="116" rx="22" ry="10" />
            <ellipse cx="1022" cy="122" rx="16" ry="8" />
            <ellipse cx="1056" cy="124" rx="18" ry="8" />

            {/* Human Silhouette 1 (left reviewer) */}
            <g transform="translate(954 188)">
              <circle cx="0" cy="-48" r="5.2" />
              <path d="M -6 -41 C -7 -30, -8 -20, -6 -16 L -5 0 L -1.5 0 L -0.5 -15 L 1 -15 L 2.2 0 L 5.8 0 L 6 -17 C 8 -24, 7.5 -34, 6 -41 C 3 -42, -3 -42, -6 -41 Z" />
              <path d="M 5 -38 L 12 -25 L 10 -23 L 4 -33 Z" />
            </g>

            {/* Friendly Robot Companion Silhouette (between the humans) */}
            <g transform="translate(982 183)">
              <line x1="0" y1="-34" x2="0" y2="-28" stroke="#06282e" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="0" cy="-35.5" r="2.2" fill="#5eead4" opacity="0.88" />
              <rect x="-8.5" y="-29" width="17" height="12.5" rx="5.5" />
              <rect x="-6.5" y="-15.5" width="13" height="10" rx="3.2" />
              <rect x="-10.5" y="-14" width="3.2" height="7" rx="1.6" />
              <rect x="7.3" y="-14" width="3.2" height="7" rx="1.6" />
              <rect x="-4.8" y="-5.5" width="3.2" height="6" rx="1.4" />
              <rect x="1.6" y="-5.5" width="3.2" height="6" rx="1.4" />
              <circle className="footer-bot-eye" cx="-3.3" cy="-22.6" r="1.45" fill="#7ffdf4" />
              <circle className="footer-bot-eye" cx="3.3" cy="-22.6" r="1.45" fill="#7ffdf4" />
            </g>

            {/* Human Silhouette 2 (right reviewer) */}
            <g transform="translate(1010 180)">
              <circle cx="0" cy="-46" r="5" />
              <path d="M -5.5 -39 C -7 -30, -8 -18, -7 -13 L -4.5 0 L -1.2 0 L -0.4 -14 L 1 -14 L 2 0 L 5.2 0 L 6.5 -14 C 7.5 -22, 7 -32, 5.5 -39 C 2.5 -40, -2.5 -40, -5.5 -39 Z" />
              <path d="M -5 -36 L -12 -23 L -10 -21 L -4 -31 Z" />
            </g>
          </g>

          {/* Subtle cyan horizon backlight rim along foreground hillside crest */}
          <path
            d="M 0 258 C 120 252, 230 260, 360 254 C 500 248, 635 256, 760 232 C 875 210, 965 168, 1085 168 C 1195 168, 1295 208, 1440 236"
            fill="none"
            stroke="url(#dsb-hill-rim)"
            strokeWidth="2.2"
          />

          {/* Foreground Hillside Mound seamlessly joining the footer body */}
          <path
            d="M -10 258 C 120 252, 230 260, 360 254 C 500 248, 635 256, 760 232 C 875 210, 965 168, 1085 168 C 1195 168, 1295 208, 1450 236 L 1450 315 L -10 315 Z"
            fill="url(#dsb-hill-front)"
          />

          {/* Edge tufts on the foreground hill */}
          <g opacity="0.92">
            {FOREGROUND_SHRUBS.map((p, idx) => (
              <PineSilhouette key={idx} x={p.x} y={p.y} s={p.s} color="#06252a" />
            ))}
          </g>
        </svg>
      </div>

      {/* Textured Dark-Teal Footer Ground Body */}
      <div className="footer-watercolor-body relative w-full">
        <div aria-hidden="true" className="footer-watercolor-grain pointer-events-none absolute inset-0" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-10 lg:pt-10 lg:pb-12">
          {/* Three divided horizontal groups matching the reference layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-9 md:gap-y-0">
            {/* Group 1: Explore */}
            <div className="md:col-span-4 md:pr-8">
              <h3 className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.2em] text-teal-200/60 mb-4">
                Explore
              </h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] font-medium text-teal-50/90">
                <li>
                  <Link to="/" className="footer-link inline-block">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/archives" className="footer-link inline-block">
                    Problem Archives
                  </Link>
                </li>
                <li>
                  <Link to="/submit" className="footer-link inline-block">
                    Submit Problem
                  </Link>
                </li>
                <li>
                  <Link to="/result" className="footer-link inline-block">
                    Result &amp; AI Chat
                  </Link>
                </li>
                <li>
                  <a href="/#how-it-works" className="footer-link inline-block">
                    How It Works
                  </a>
                </li>
              </ul>
            </div>

            {/* Group 2: Workspace */}
            <div className="md:col-span-4 md:border-l md:border-teal-200/15 md:px-8">
              <h3 className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.2em] text-teal-200/60 mb-4">
                Workspace
              </h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] font-medium text-teal-50/90">
                <li>
                  <Link to="/profile" className="footer-link inline-block">
                    My Profile
                  </Link>
                </li>
                <li>
                  <Link to="/auth" className="footer-link inline-block">
                    Login / Register
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="footer-link inline-block">
                    Admin Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="footer-link inline-block">
                    Status Updates
                  </Link>
                </li>
                <li>
                  <Link to="/archives" className="footer-link inline-block">
                    Final Verdicts
                  </Link>
                </li>
                <li>
                  <Link to="/result" className="footer-link inline-block">
                    AI Analysis
                  </Link>
                </li>
              </ul>
            </div>

            {/* Group 3: Review Policy */}
            <div className="md:col-span-4 md:border-l md:border-teal-200/15 md:pl-8">
              <h3 className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.2em] text-teal-200/60 mb-4">
                Review Policy
              </h3>
              <p className="text-[13px] leading-[1.65] text-teal-100/75 max-w-xs">
                AI-assisted problem intake paired with human manual review. AI outputs are initial analyses only and do not constitute final verdicts.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.14em] text-teal-300/80">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(94,234,212,0.9)]" />
                <span>Human-Verified Decisions</span>
              </div>
            </div>
          </div>

          {/* Bottom attribution row */}
          <div className="mt-10 pt-6 border-t border-teal-200/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-teal-100/60">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-teal-300/35 bg-teal-400/10 text-[9.5px] font-bold tracking-wider text-teal-200">
                DS
              </span>
              <span>
                © {year} <strong className="font-semibold text-teal-50/90">Desperately Seeking Bot</strong> · Intelligent intake with manual team review.
              </span>
            </div>

            <Link
              to="/submit"
              className="footer-link inline-flex items-center gap-1.5 text-[12px] font-medium text-teal-200/80 whitespace-nowrap"
            >
              <span>Start a new submission</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
