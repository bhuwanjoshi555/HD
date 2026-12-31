/** Original editorial panorama: shared Nepal-side approach and two standard summit routes. */
export function Everest2026Routes() {
  const paths = [
    { d: "M70 387 100 365 123 347 137 330 165 320 195 313 239 308 285 300 329 291 362 282 385 260 407 247 420 224 444 207 468 192", color: "#f8bf65", dash: undefined },
    { d: "M468 192 496 173 479 152 452 141 425 126 403 113 378 99 349 82 322 64", color: "#f3f7fa", dash: "9 5" },
    { d: "M468 192 503 186 536 167 565 158 585 140 609 122 624 101 639 78", color: "#70e6d0", dash: "3 6" },
  ];
  return <figure className="route-figure">
    <div className="route-heading"><span>Everest massif · Nepal side</span><h3>One approach, two summits</h3><p>Why work in the Khumbu Icefall matters to both mountains</p></div>
    <div className="changabang-map">
      <svg className="changabang-map-art" viewBox="0 0 760 440" role="img" aria-labelledby="everest-2026-map-title everest-2026-map-desc">
        <title id="everest-2026-map-title">Standard Nepal-side climbing routes to Everest and Lhotse</title>
        <desc id="everest-2026-map-desc">Original schematic relief showing a shared route from Everest Base Camp through Khumbu Icefall, Camp I, Western Cwm, Camp II and the Lhotse Face around Camp III. Routes separate above Camp III, with Everest accessed by the South Col and southeast ridge, while Lhotse is reached through its summit couloir. This is not a GPS trace or a ski descent line.</desc>
        <defs>
          <linearGradient id="ev26-sky" x2="0" y2="1"><stop stopColor="#19364d"/><stop offset="1" stopColor="#91b7c6"/></linearGradient>
          <linearGradient id="ev26-rock" x2=".65" y2="1"><stop stopColor="#e2ecee"/><stop offset=".48" stopColor="#849eae"/><stop offset="1" stopColor="#405b6a"/></linearGradient>
          <linearGradient id="ev26-ice" x2=".3" y2="1"><stop stopColor="#eef8f7"/><stop offset="1" stopColor="#83abba"/></linearGradient>
        </defs>
        <rect width="760" height="440" fill="url(#ev26-sky)"/>
        <path fill="#7796aa" d="M0 207 55 139 93 167 150 94 190 151 224 108 268 168 322 115 379 164 435 112 493 153 544 111 600 167 666 103 710 153 760 123V440H0Z"/>
        <path fill="#bfd2da" d="M55 139 93 167 150 94 190 151 224 108 268 168 221 136 190 173 150 119 96 191Z M666 103 710 153 760 123V145L713 176 667 129Z"/>
        <path fill="url(#ev26-rock)" d="M0 330 50 287 100 255 150 223 202 170 242 137 279 100 322 64 349 82 378 99 403 113 425 126 452 141 479 152 496 173 524 160 559 143 588 113 613 93 639 78 670 119 699 145 725 196 760 211V440H0Z"/>
        <path fill="#eaf2f3" d="M150 223 202 170 242 137 279 100 322 64 349 82 378 99 403 113 425 126 452 141 479 152 496 173 474 164 445 165 418 146 391 141 355 107 332 98 318 135 292 165 267 192 244 213 209 228 183 257Z"/>
        <path fill="#607c8e" d="M322 64 332 98 318 135 292 165 267 192 244 213 209 228 183 257 154 281 206 258 252 235 287 217 306 192 325 158 345 136 355 107Z"/>
        <path fill="#dbeaf0" d="M496 173 524 160 559 143 588 113 613 93 639 78 670 119 699 145 725 196 760 211V236L712 208 685 164 655 141 639 101 626 145 603 192 579 226 548 251 516 278 481 301 445 317 400 324 366 312 385 260 419 224 453 198Z"/>
        <path fill="#7898a7" d="M639 78 639 101 626 145 603 192 579 226 548 251 516 278 481 301 445 317 489 312 529 295 574 264 610 226 641 181 655 141Z"/>
        <g fill="none" stroke="#edf5f4" strokeWidth="2" opacity=".65"><path d="M392 280 436 239 469 214 524 196"/><path d="M373 295 429 267 471 249 516 227"/><path d="M420 309 465 286 502 254"/><path d="M587 180 605 153 628 116"/></g>
        <path fill="#597b8a" d="M0 344 95 306 180 270 242 270 293 284 350 277 386 292 433 315 502 339 570 390 610 440H0Z"/>
        <path fill="url(#ev26-ice)" d="M0 365 75 347 124 318 165 302 195 296 239 294 285 287 329 278 362 270 386 292 361 310 329 321 284 330 230 338 181 353 124 389 89 440H0Z"/>
        <g stroke="#6596a9" fill="none" strokeWidth="2" opacity=".8"><path d="M20 384 49 369 68 374 98 354"/><path d="M73 407 91 387 112 384 141 362"/><path d="M136 344 156 330 179 332"/><path d="M209 323 236 315 262 320"/><path d="M285 311 306 307 330 309"/></g>
        <g fill="#c5dfe4" stroke="#729aaa" strokeWidth="1.3">{[[86,366],[110,345],[129,353],[145,330],[164,338],[180,316]].map(([x,y])=><path key={x} d={`M${x-7} ${y+10} l4 -20 8 -5 8 17 -4 8Z`}/>)}</g>
        <path fill="#476473" d="M760 263 714 229 670 246 631 273 591 303 537 326 487 366 440 398 414 440H760Z"/>
        <path fill="#a7c0ca" d="M760 263 714 229 670 246 631 273 591 303 537 326 487 366 440 398 414 440 462 414 514 372 556 349 607 322 649 293 683 270 714 250 760 283Z"/>
        {paths.map(p=><g key={p.d}><path d={p.d} stroke="#213b49" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d={p.d} stroke={p.color} strokeWidth="4.5" strokeDasharray={p.dash} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>)}
        {[[70,387],[165,320],[329,291],[420,224],[468,192],[496,173],[322,64],[639,78]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#173646" stroke="#fff" strokeWidth="2"/>)}
        <g stroke="#f5f8f6" strokeWidth="1.5" fill="none"><path d="M70 394 87 413H101"/><path d="M165 313 153 291H131"/><path d="M329 298 339 322H359"/><path d="M420 217 391 195H373"/><path d="M496 166 511 117"/><path d="M381 104 359 143"/><path d="M600 128 630 158H648"/></g>
        <g fill="#fff" stroke="#203c4b" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" fontWeight="700" fontSize="18">
          <text x="322" y="25" textAnchor="middle" fontSize="23">Everest</text><text x="322" y="46" textAnchor="middle" fontSize="17">8,848.86 m</text>
          <text x="639" y="39" textAnchor="middle" fontSize="23">Lhotse</text><text x="639" y="60" textAnchor="middle" fontSize="17">8,516 m</text>
          <text x="105" y="420">Base Camp</text><text x="23" y="313">Khumbu Icefall</text>
          <text x="129" y="286" textAnchor="end">Camp I</text>
          <text x="239" y="343" textAnchor="middle">Western Cwm</text>
          <text x="363" y="329">Camp II</text>
          <text x="370" y="191" textAnchor="end">Camp III</text>
          <text x="480" y="263" textAnchor="middle">Lhotse Face</text>
          <text x="517" y="111">South Col</text>
          <text x="348" y="155" textAnchor="end">Southeast Ridge</text>
          <text x="650" y="165">Couloir</text>
          <text x="646" y="354" textAnchor="middle" fontSize="21">Nuptse</text>
        </g>
      </svg>
      <div className="ev26-legend"><span><i style={{background:"#d69336"}}/>Shared approach</span><span><i style={{borderTop:"3px dashed #526879"}}/>Everest route</span><span><i style={{borderTop:"3px dotted #087c6a"}}/>Lhotse route</span></div>
      <p className="changabang-map-note">Original Himalayan Dispatch illustration. The relief and route placement are schematic, not a topographic or navigational map. The lines mark standard climbing routes, not actual ski descent tracks or individual expedition progress. Sources: <a href="https://explorersweb.com/the-70th-anniversary-of-the-first-ascent-of-lhotse/">Explorersweb</a> and <a href="https://www.alanarnette.com/everest-home/everest-south-col-route/">Alan Arnette</a>.</p>
    </div>
  </figure>;
}

const summits = [["17 May",70],["18 May",86],["20 May",274],["21 May",189],["22 May",93],["23 May",100]] as const;
export function Everest2026SummitChart() {
  return <figure className="route-figure" id="everest-2026-summit-chart">
    <div className="route-heading"><span>Spring 2026 · selected days</span><h3>Summits concentrated in a short window</h3><p>Recorded Everest summits, Himalayan Database</p></div>
    <div className="ev26-chart">
      <div className="ev26-axis" aria-hidden="true"><span>0</span><span>100</span><span>200</span><span>300</span></div>
      <ul aria-label="Summit records by selected date" className="ev26-bars">
        {summits.map(([date,value])=><li key={date}><span>{date}</span><div className="ev26-track"><div className={value===274?"ev26-bar peak":"ev26-bar"} style={{width:`${value/3}%`}}/></div><strong>{value}</strong></li>)}
      </ul>
    </div>
    <figcaption className="route-caption">Selected dates only; omitted dates are not zero counts. Source: <a href="https://himalayan-database.climbing-history.org/seasons/2026/spring">Himalayan Database, spring 2026 season report</a> (December 2026 release).</figcaption>
  </figure>;
}
