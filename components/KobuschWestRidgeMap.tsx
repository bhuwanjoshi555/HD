/** Original schematic of Kobusch's intended route — not a completed GPS trace. */
export function KobuschWestRidgeMap() {
  const stops = [[86,359],[211,274],[363,184],[558,162],[623,72]] as const;
  const route = "M86 359 127 334 162 305 211 274 248 250 278 224 303 207 334 194 363 184 397 176 435 163 476 160 490 179 532 191 558 162 575 139 591 114 608 92 623 72";
  return (
    <div className="changabang-map">
      <svg className="changabang-map-art" viewBox="0 0 760 420" role="img" aria-labelledby="kobusch-west-map-title kobusch-west-map-desc">
        <title id="kobusch-west-map-title">Jost Kobusch’s intended Everest West Ridge route</title>
        <desc id="kobusch-west-map-desc">Original, schematic cutaway panorama. Five numbered waypoints correspond to the Khumbu Glacier approach, Lho La, West Shoulder and upper ridge, Hornbein Couloir on the north face, and the Everest summit. The dashed amber line represents the intended route, not a GPS track or a completed ascent. The climber’s previous reported high point is 7537 metres in December 2024; his first December 2026 push ended at about 6000 metres.</desc>
        <defs>
          <linearGradient id="kw-sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#213c51"/><stop offset=".75" stopColor="#91aebc"/><stop offset="1" stopColor="#d3e0e0"/></linearGradient>
          <linearGradient id="kw-rock" x1="0" x2=".9" y1="0" y2="1"><stop stopColor="#bdced1"/><stop offset=".6" stopColor="#718e9c"/><stop offset="1" stopColor="#364f60"/></linearGradient>
          <linearGradient id="kw-snow" x1="0" x2=".8" y1="0" y2="1"><stop stopColor="#f3f6f4"/><stop offset=".6" stopColor="#cfdee0"/><stop offset="1" stopColor="#8fadb7"/></linearGradient>
          <linearGradient id="kw-ice" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#e4f1f0"/><stop offset="1" stopColor="#94b8c3"/></linearGradient>
        </defs>
        <rect width="760" height="420" fill="url(#kw-sky)"/>
        <path fill="#91aab8" d="M0 154 46 109 86 137 127 94 171 142 228 109 272 154 314 98 362 127 410 92 459 128 511 101 562 138 610 100 651 130 706 92 760 140V316H0Z"/>
        <path fill="#c8d9dc" d="M0 154 46 109 86 137 127 94 171 142 162 151 127 114 84 156 46 128 0 174Z M651 130 706 92 760 140V158L707 113 657 146Z"/>
        {/* Broad Everest massif, with the western ridgeline and exposed north face. */}
        <path fill="url(#kw-rock)" d="M190 274 211 274 248 250 278 224 303 207 334 194 363 184 397 176 435 163 476 160 503 137 532 113 558 105 587 84 623 72 648 106 667 122 695 168 725 202 760 234V420H197L170 346Z"/>
        <path fill="url(#kw-snow)" d="M190 274 211 274 248 250 278 224 303 207 334 194 363 184 397 176 435 163 476 160 503 137 532 113 558 105 587 84 623 72 608 105 577 139 548 163 496 187 456 213 437 257 373 294 320 310 258 342 214 348Z"/>
        <path fill="#e8f0ee" d="M211 274 248 250 278 224 303 207 334 194 363 184 397 176 435 163 476 160 503 137 532 113 558 105 587 84 623 72 608 93 581 110 561 124 540 131 514 159 482 177 441 182 403 194 371 201 336 209 308 227 284 245 252 268 215 292Z"/>
        <path fill="#496778" d="M623 72 648 106 667 122 695 168 725 202 760 234V370L715 341 673 284 650 253 634 203 628 157 608 105Z"/>
        <path fill="#d8e5e5" d="m623 72 25 34 19 16 28 46 30 34 35 32v23l-44-38-36-36-21-39-21-19Z"/>
        <path fill="#8aa3ae" d="m596 130-33 46-29 40-29 50-43 47 45-22 43-55 26-49 25-39Z"/>
        <path fill="#d9e8e9" d="m527 169-30 37-17 37-32 44 23-10 30-46 18-28 24-27Z"/>
        <path fill="#63828f" d="m435 202-32 43-30 48-38 31 40-19 34-45 25-34Z"/>
        <path fill="#e8efeb" d="m361 215-28 36-16 32-39 43 23-7 32-32 19-33 19-26Z"/>
        {/* Narrow snowy couloir in the north-face cutaway. */}
        <path fill="#e0edee" d="M598 111 575 146 558 177 537 205 515 209 537 181 551 147 573 120Z"/>
        <path fill="#a4bdc7" d="M598 111 575 146 558 177 537 205 545 184 566 147 580 125Z"/>
        {/* Lho La lies between the massif and opposing ridge. */}
        <path fill="url(#kw-rock)" d="M0 206 37 169 67 132 103 118 125 155 154 177 179 224 211 274 188 310 146 350 72 369 0 341Z"/>
        <path fill="#dce8e8" d="M0 206 37 169 67 132 103 118 125 155 154 177 179 224 211 274 199 281 169 240 141 203 113 179 90 151 66 162 43 191 0 229Z"/>
        <path fill="#7895a0" d="m103 135 11 43 18 51 34 45 22 55-26-22-36-52-13-43-17-40Z"/>
        {/* Glacier approach, kept distinct from the standard South Col icefall route. */}
        <path fill="url(#kw-ice)" d="M135 286 173 282 211 274 229 287 214 318 185 339 155 356 129 383 108 420H0V374L39 346 78 323Z"/>
        <path fill="#bfd4da" d="M135 302 176 296 198 286 184 311 157 329 134 351 98 370 75 398 68 420H28L53 385 81 352 112 326Z"/>
        <path fill="none" stroke="#7094a4" strokeWidth="2" opacity=".8" d="M125 318 157 306 178 311 M93 345 110 334 137 339 M64 369 82 357 107 361 M30 400 54 387 71 391"/>
        <path fill="#526f7a" d="M0 346 37 337 56 350 44 377 20 401 0 410Z M760 307 722 291 684 314 650 330 610 356 554 373 524 420H760Z"/>
        <path fill="#b2c7ca" d="M760 307 722 291 684 314 650 330 610 356 554 373 524 420 552 403 575 381 620 368 659 344 689 329 722 307 760 323Z"/>
        {/* All of the line is a plan, not an achieved route. */}
        <path d={route} fill="none" stroke="#233d49" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity=".9"/>
        <path d={route} fill="none" stroke="#ffca79" strokeWidth="4.5" strokeDasharray="8 7" strokeLinecap="round" strokeLinejoin="round"/>
        <g textAnchor="middle" dominantBaseline="central">
          {stops.map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><circle r="14" fill="#1a3746" stroke="#fff" strokeWidth="2.2"/><text y=".5" fontSize="17" fontWeight="700" fill="#fff">{i+1}</text></g>)}
        </g>
        <g fill="#fff" stroke="#213d4c" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" fontSize="20" fontWeight="700">
          <text x="623" y="25" textAnchor="middle">Everest</text>
          <text x="623" y="44" fontSize="15" fontWeight="500" textAnchor="middle">8,849 m · objective</text>
          <text x="203" y="243" textAnchor="middle">Lho La</text>
          <text x="330" y="145" textAnchor="middle">West Shoulder</text>
          <text x="431" y="116" textAnchor="middle" fontSize="17">West Ridge</text>
          <text x="516" y="230" textAnchor="middle" fontSize="17">Hornbein Couloir</text>
          <text x="516" y="249" textAnchor="middle" fontSize="15" fontWeight="500">North face</text>
          <text x="91" y="397" textAnchor="middle" fontSize="18">Khumbu Glacier</text>
        </g>
        <g fill="none" stroke="#f0f3ee" strokeWidth="1.6" strokeLinecap="round"><path d="M330 151 353 169"/><path d="M431 123 451 153"/><path d="M516 213 534 200 541 188"/></g>
      </svg>
      <div className="changabang-map-toolbar">
        <div className="changabang-map-legend kobusch-intended-legend"><span aria-hidden="true"/>Intended route · not completed</div>
      </div>
      <p className="changabang-map-note">Original Himalayan Dispatch illustration. Schematic cutaway; not a topographic or navigational map. The planned line is not a GPS track. Numbers correspond to the stages below.</p>
    </div>
  );
}
