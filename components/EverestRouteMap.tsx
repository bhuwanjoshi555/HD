import { AnimatedExpeditionMap } from "./AnimatedExpeditionMap";

// The geography is deliberately exaggerated to distinguish the historical stages.
// This is not a surveyed map, modern terrain model, or a current climbing route.
const route = "M 61 427 L 83 414 109 395 119 381 139 370 149 350 169 335 192 337 216 331 250 329 284 328 321 324 352 321 385 315 420 302 444 288 467 268 488 252 474 237 498 223 510 202 487 193 466 178 441 169 409 151 391 137 370 128 348 112 325 105 307 89 286 78 270 74 245 53";
const stops = [
  { x: 61, y: 427 }, // Base camp
  { x: 149, y: 350 }, // Icefall
  { x: 321, y: 324 }, // Western Cwm
  { x: 467, y: 268 }, // Lhotse Face
  { x: 510, y: 202 }, // South Col / Camp VIII
  { x: 409, y: 151 }, // Camp IX
  { x: 348, y: 112 }, // South Summit
  { x: 286, y: 78 }, // Hillary Step
  { x: 245, y: 53 }, // Main summit
] as const;

export function EverestRouteMap() {
  return (
    <AnimatedExpeditionMap id="everest-1953" title="Illustrated 1953 Everest first-ascent route" description="Schematic cutaway panorama from the Nepal side. Nine numbered stages trace the route from Base Camp through the Khumbu Icefall, Western Cwm and Lhotse Face, to the South Col, Camp IX, South Summit, the Hillary Step as it existed in 1953, and the top of Everest. Mountain relief and the upper ridge are exaggerated to make the stages legible." legend="1953 ascent route" route={route} points={stops}
      labels={
        <>
          <g fill="#fff" fontSize="23" fontWeight="700" paintOrder="stroke" stroke="#213c4e" strokeWidth="4" strokeLinejoin="round">
            <text x="177" y="23" textAnchor="middle">Everest</text>
            <text x="177" y="42" textAnchor="middle" fontSize="15" fontWeight="500">8,848.86 m</text>
            <text x="619" y="36" textAnchor="middle">Lhotse</text>
          </g>
          <g fontSize="17" fontWeight="700" fill="#203944" paintOrder="stroke" stroke="#e2eced" strokeWidth="3.5" strokeLinejoin="round">
            <text x="38" y="468">Base Camp</text>
            <text x="69" y="319" transform="rotate(-12 69 319)">Khumbu Icefall</text>
            <text x="281" y="358" textAnchor="middle">Western Cwm</text>
            <text x="537" y="276" transform="rotate(-42 537 276)">Lhotse Face</text>
            <text x="528" y="185">South Col</text>
            <text x="682" y="315" textAnchor="middle" fill="#fff" stroke="#435b66">Nuptse</text>
          </g>
        </>
      }>
      <defs>
        <linearGradient id="ev-sky" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#203849"/><stop offset=".65" stopColor="#9bb6c3"/><stop offset="1" stopColor="#e2e7e5"/>
        </linearGradient>
        <linearGradient id="ev-rock" x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#dce2df"/><stop offset=".52" stopColor="#81969c"/><stop offset="1" stopColor="#405b65"/>
        </linearGradient>
        <linearGradient id="ev-ice" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#f0f5ef"/><stop offset=".52" stopColor="#cbdce1"/><stop offset="1" stopColor="#7da4b2"/>
        </linearGradient>
        <linearGradient id="ev-cwm" x1="0" x2=".3" y1="0" y2="1">
          <stop stopColor="#f2f6f2"/><stop offset="1" stopColor="#9db5ba"/>
        </linearGradient>
        <linearGradient id="ev-front" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#9aadb2"/><stop offset=".55" stopColor="#5c7781"/><stop offset="1" stopColor="#233e48"/>
        </linearGradient>
      </defs>
      <rect width="760" height="490" fill="url(#ev-sky)"/>
      {/* Distant Himalayan ridges. */}
      <path fill="#a4bbc3" opacity=".66" d="M0 173 50 108 78 143 126 86 173 151 233 108 289 144 319 125 382 187 423 119 477 146 531 96 570 159 610 123 661 140 716 87 760 126V376H0Z"/>
      <path fill="#dbe5e4" opacity=".82" d="M0 173 50 108 78 143 126 86 153 124 129 115 113 139 95 137 77 162 50 135 13 195Z M661 140 716 87 760 126V146L717 104 699 139 690 144 684 158Z"/>
      {/* Everest: west ridge to the left; Southeast Ridge descends towards the South Col to the right. */}
      <path fill="url(#ev-rock)" d="M245 53 270 74 286 78 307 89 325 105 348 112 370 128 391 137 409 151 441 169 466 178 487 193 510 202 501 254 469 289 420 315 345 331 259 324 184 302 112 273 63 235 109 214 155 154 181 112 205 92Z"/>
      <path fill="#e1e9e6" d="M245 53 205 92 181 112 155 154 109 214 63 235 112 273 139 251 173 220 187 177 214 139 231 98Z"/>
      <path fill="#657c86" d="M245 53 270 74 286 78 307 89 325 105 348 112 370 128 391 137 409 151 441 169 466 178 487 193 510 202 501 254 469 289 431 277 398 248 355 225 318 174 284 135 266 93Z"/>
      <path fill="#f4f6f1" d="M245 53 270 74 286 78 307 89 325 105 348 112 370 128 391 137 409 151 441 169 466 178 487 193 510 202 499 217 477 202 452 191 431 185 402 163 386 153 366 146 341 127 320 118 299 104 282 91 267 87Z"/>
      <path fill="#aabbbf" d="m235 105-32 63-22 50-36 40 60-26 26-61 16-21Z"/>
      <path fill="#f3f6f1" d="m202 123-22 45-22 38-18 35 20-13 29-41 22-43 10-35Z"/>
      <path fill="#4e6875" d="m254 102 27 60 16 40 36 55 27 43-61-35-24-59-13-40Z"/>
      <path fill="#c7d7d9" d="m269 113 31 47 21 26 34 48 30 13-32-27-24-37-24-27Z"/>
      <path fill="#adbec1" d="m358 170 20 38 30 39 38 39-21-42-24-31-15-26Z"/>
      <path fill="#f0f4ef" opacity=".85" d="m338 159 22 38 16 23 31 24-18-24-25-38Z"/>
      {/* Lhotse and its broad face above the Cwm. */}
      <path fill="url(#ev-rock)" d="M510 202 528 171 546 136 571 114 594 85 616 60 638 99 655 124 677 173 700 209 727 266 760 287V405L659 384 579 346 521 310 467 268 490 243Z"/>
      <path fill="url(#ev-ice)" d="M616 60 594 85 571 114 546 136 528 171 510 202 490 243 467 268 521 310 579 346 605 309 579 271 574 239 590 205 586 177 606 143Z"/>
      <path fill="#6d7e83" d="m616 60 22 39 17 25 22 49 23 36 27 57 33 21v49l-50-22-32-63-38-57-13-54Z"/>
      <path fill="#ecf1ed" d="m616 60 6 69 24 49 15 10 33 55 20 11-27-45-22-43-24-39Z"/>
      <path fill="#b7cfd5" d="m578 133-22 34-16 38-27 40-22 26 26 21 28-25 8-36 23-39Z"/>
      <path fill="none" stroke="#7b9ca9" opacity=".8" strokeWidth="2.4" d="m559 185-19 29-13 16m43-13-19 31-22 28m57-45-14 34-23 26m47-2-21 29"/>
      {/* The Western Cwm is the valley between Everest and Nuptse. */}
      <path fill="url(#ev-cwm)" d="M120 285 185 294 259 306 312 302 375 290 431 277 467 268 490 293 457 314 415 338 369 358 288 377 225 394 190 411 142 482 0 490V444L41 412 73 366Z"/>
      <path fill="#9cb8c1" opacity=".65" d="M111 348 167 340 215 352 267 348 337 333 398 309 442 291 466 282 434 307 386 333 312 358 243 370 185 389 137 430 91 490H36L87 430Z"/>
      <path fill="none" stroke="#98adb2" strokeWidth="2" opacity=".74" d="m194 325 50-7 49 3 61-13 39-14m-175 84 66-16 39-5 51-20 37-15m-240 89 49-28 32 1"/>
      {/* Icefall: a field of broken seracs, distinct from the valley's gentler surface. */}
      <g stroke="#658e9e" strokeWidth="1.1" strokeLinejoin="round">
        {[
          [76,378],[94,348],[110,365],[128,329],[154,311],[163,361],[183,345],[99,395],
          [123,392],[145,381],[78,414],[107,423],[137,351],[178,318],[198,365],
          [52,400],[60,443],[92,455],[131,437],[155,410],[180,389],
        ].map(([x,y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path fill="#d4e8eb" d={i%2===0 ? "M-7 8 -4-7 5-14 11 3 7 11Z" : "M-9 6 -6-12 3-17 10-2 5 10Z"}/>
            <path fill="#90b8c5" d={i%2===0 ? "M5-14 11 3 7 11 2 5Z" : "M3-17 10-2 5 10 1 3Z"}/>
          </g>
        ))}
      </g>
      {/* Nuptse foreground ridge, set below the cutaway valley so it does not obscure the climb. */}
      <path fill="url(#ev-front)" d="M760 285 728 269 708 239 683 267 654 265 629 294 604 283 585 316 556 324 527 351 491 360 459 383 423 389 391 421 361 448 331 490H760Z"/>
      <path fill="#d2dfdf" d="M760 285 728 269 708 239 683 267 654 265 629 294 604 283 585 316 556 324 527 351 491 360 459 383 423 389 391 421 361 448 389 433 425 405 460 396 497 375 538 365 558 339 592 337 606 303 633 312 660 283 686 285 709 256 723 285Z"/>
      <path fill="#66818b" d="m708 239 17 45 21 17 14 28v66l-34-53-31-26 8-36Z"/>
      <path fill="#9bb0b3" d="m654 265-17 52-20 31-29 38 24-13 33-43 21-28Z"/>
      <path fill="#344e59" d="m629 294-29 59-36 40-25 46 47-33 30-42 20-37Z"/>
      <path fill="#cbd6d4" d="m491 360-29 45-35 36 20-7 37-30 25-43Z"/>
      {/* Moraines around the expedition's lower camp. */}
      <path fill="#536d73" d="M0 363 26 378 43 396 27 420 14 449 0 456Z M0 490 47 475 75 462 98 475 145 461 174 490Z"/>
      <path fill="#b6c7c6" d="m0 363 26 15 17 18-10 7-13-15-20-10Z m0 115v12h21l35-14 19-2 23 8 27-10 20-11-47 14-23-13-28 13Z"/>
      {/* Small tent symbols along the approach communicate expedition logistics. */}
      <g fill="#e8b468" stroke="#5a6257" strokeWidth="1.4">
        <path d="M33 439 43 425 54 439Z"/><path d="M49 451 57 439 67 451Z"/>
      </g>
    </AnimatedExpeditionMap>
  );
}
