/** Independent coordinate-based editorial locator. Decorative relief is schematic. */
const peaks = [
  {name:"Koz Sar",lat:36.7194,lon:74.0886,elevation:"6,677 m",outcome:"29 Aug · New south-face route",kind:"route"},
  {name:"Sosbun Brakk",lat:35.9337,lon:75.5537,elevation:"c. 6,414 m",outcome:"October · New north-face route",kind:"route"},
  {name:"K2",lat:35.8825,lon:76.5133,elevation:"8,611 m",outcome:"No reported summer summit",kind:"none"},
  {name:"Gasherbrum II",lat:35.7583,lon:76.6533,elevation:"8,035 m",outcome:"21 Jul · Summit reported",kind:"summit"},
  {name:"Gasherbrum I",lat:35.7236,lon:76.6961,elevation:"8,080 m",outcome:"1 Aug · Summit reported",kind:"summit"},
] as const;
type Kind = typeof peaks[number]["kind"];
const colors = {route:"#ffcc81",none:"#e8eef1",summit:"#7ce4c8"};
const regional = (lat:number,lon:number) => [64+(lon-74)*228,28+(36.85-lat)*282];
const detail = (lat:number,lon:number) => [210+(lon-76.48)*1320,22+(35.91-lat)*1630];

function PeakMarker({x,y,kind}:{x:number;y:number;kind:Kind}) {
  const color = colors[kind];
  return <g transform={`translate(${x} ${y})`} stroke="#163844" strokeWidth="2.5">
    {kind === "route" ? <path d="M0 -8 8 0 0 8 -8 0Z" fill={color}/> :
      kind === "none" ? <circle r="7.5" fill="#23404f" stroke={color} strokeWidth="3"/> : <circle r="7.5" fill={color}/>}
  </g>;
}

export function Karakoram2026Map() {
  return <figure className="route-figure">
    <div className="route-heading"><span>Karakoram · 2026 season</span><h3>Five mountains, three climbing areas</h3><p>Selected expedition objectives from west to east</p></div>
    <div className="changabang-map">
      <svg className="changabang-map-art" viewBox="0 0 760 410" role="img" aria-labelledby="karakoram-2026-map-title karakoram-2026-map-desc">
        <title id="karakoram-2026-map-title">Regional locations of the five featured 2026 Karakoram mountains</title>
        <desc id="karakoram-2026-map-desc">North-up approximate coordinate locator. Koz Sar in the Batura Muztagh is far to the northwest of Sosbun Brakk, which is west of the K2 and Gasherbrum group. A box identifies the area shown in the closer map below. No climbing routes or political borders are plotted.</desc>
        <defs><linearGradient id="kk26-bg" x2=".8" y2="1"><stop stopColor="#284c5a"/><stop offset="1" stopColor="#152f41"/></linearGradient></defs>
        <rect width="760" height="410" fill="url(#kk26-bg)"/>
        {/* Stylised ridgeline bands imply mountainous terrain, not actual contour data. */}
        <path fill="#43616f" d="M0 40 37 25 88 45 126 27 174 71 202 51 246 87 299 74 340 113 382 102 416 139 455 142 480 175 521 170 548 208 582 204 624 251 664 238 710 277 760 281V390L721 366 674 371 638 342 590 344 548 310 502 298 449 265 411 252 374 217 320 222 288 185 242 177 205 137 157 153 126 113 82 128 39 94 0 111Z"/>
        <path fill="#65818b" opacity=".75" d="M0 53 37 37 88 62 126 41 174 89 202 66 246 102 299 90 340 130 382 117 416 157 455 160 480 193 521 188 548 224 582 221 624 267 664 254 710 291 760 297V338L721 317 674 331 631 301 587 299 544 268 500 253 448 221 407 211 371 173 320 180 286 142 242 137 204 102 160 121 124 81 83 95 39 63 0 82Z"/>
        <g fill="none" stroke="#a5bcc3" strokeWidth="1.3" opacity=".28">
          <path d="M0 120 40 101 83 140 126 125 159 165 203 150 242 191 278 195 321 234 376 231 418 267 452 279 502 314 550 325 590 358 638 357 679 385 723 379 760 400"/>
          <path d="M0 140 40 122 83 157 126 144 159 183 203 169 242 211 278 215 321 254 376 251 418 287 452 299 502 334 550 345 590 378"/>
          <path d="M0 24 38 10 86 29 126 11 175 55 202 35 246 72 299 58 340 97 381 86 416 124 455 126 480 159 521 155 548 193 582 189 624 234 664 223 710 261 760 265"/>
        </g>
        <g stroke="#b6c8cd" strokeDasharray="3 6" strokeWidth="1" opacity=".42">
          {[74,75,76,77].map(lon=><path key={lon} d={`M${regional(36.85,lon)[0]} 20V382`}/>)}
          {[36.5,36].map(lat=><path key={lat} d={`M35 ${regional(lat,74)[1]}H748`}/>)}
        </g>
        <g fill="#c7d5d8" fontSize="14">
          {[74,75,76,77].map(lon=><text key={lon} x={lon===77?742:regional(36.85,lon)[0]} y="400" textAnchor={lon===77?"end":"middle"}>{lon}° E</text>)}
          {[36.5,36].map(lat=><text key={lat} x="13" y={regional(lat,74)[1]-6}>{lat}° N</text>)}
        </g>
        <g transform="translate(707 38)" fill="#e5eef0" textAnchor="middle"><text y="-12" fontWeight="700" fontSize="16">N</text><path d="M0 0 -7 25 0 19 7 25Z"/><path d="M0 19V39" stroke="#e5eef0" strokeWidth="1.5"/></g>
        <g fill="#c4d6dc" fontSize="17" letterSpacing="1.2" fontWeight="600"><text x="78" y="148">BATURA MUZTAGH</text><text x="260" y="318">SPANTIK–SOSBUN</text><text x="559" y="229">BALTORO</text></g>
        <rect x="613" y="282" width="82" height="83" rx="4" fill="#b2dbe1" fillOpacity=".1" stroke="#b8d6db" strokeDasharray="6 4" strokeWidth="1.5"/>
        <g stroke="#d4e3e6" strokeWidth="1.5" fill="none"><path d="M84 65 105 45 127 45"/><path d="M418 286 395 242 356 242"/><path d="M637 301 605 277 581 277"/><path d="M669 336 650 352 640 370H610 M679 346 650 352"/></g>
        {peaks.map(p=>{const [x,y]=regional(p.lat,p.lon);return <PeakMarker key={p.name} x={x} y={y} kind={p.kind}/>;})}
        <g fill="#fff" stroke="#213c49" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" fontWeight="700" fontSize="21">
          <text x="132" y="43">Koz Sar</text><text x="132" y="64" fontSize="16" fontWeight="500">6,677 m</text>
          <text x="350" y="235" textAnchor="end">Sosbun Brakk</text><text x="350" y="257" textAnchor="end" fontSize="16" fontWeight="500">c. 6,414 m</text>
          <text x="575" y="272" textAnchor="end">K2</text>
          <text x="604" y="378" textAnchor="end" fontSize="18">Gasherbrum I &amp; II</text>
          <text x="696" y="276" textAnchor="end" fontSize="15" fontWeight="500">Detail below</text>
        </g>
      </svg>
      <div className="kk26-detail-heading">Closer view: K2 and the Gasherbrum group</div>
      <svg className="changabang-map-art" viewBox="0 0 760 355" role="img" aria-labelledby="karakoram-2026-detail-title karakoram-2026-detail-desc">
        <title id="karakoram-2026-detail-title">K2, Gasherbrum II and Gasherbrum I in closer geographic detail</title>
        <desc id="karakoram-2026-detail-desc">The enlarged north-up locator shows K2 at the northwest, Gasherbrum II southeast of K2 and Gasherbrum I further southeast. Outcome labels distinguish the summitless K2 summer from the reported Gasherbrum climbs.</desc>
        <rect width="760" height="355" fill="#213d4b"/>
        <path fill="#476673" d="M0 21 50 44 112 25 166 54 229 33 280 82 336 78 378 135 424 127 464 187 509 183 546 238 603 242 655 294 711 286 760 315V355H680L622 332 577 310 524 294 484 254 432 253 391 207 343 206 302 154 258 153 220 103 174 129 117 91 55 111 0 79Z"/>
        <path fill="#76919b" d="M0 32 50 55 112 36 166 65 229 44 280 93 336 89 378 146 424 138 464 198 509 194 546 249 603 253 655 305 711 297 760 326V347L704 327 658 339 602 285 541 283 493 228 452 234 411 176 364 182 322 125 273 131 229 81 166 102 111 72 52 89 0 61Z"/>
        <g fill="none" stroke="#acc1c6" strokeDasharray="3 6" opacity=".4">
          {[76.5,76.6,76.7].map(lon=><path key={lon} d={`M${detail(35.91,lon)[0]} 12V341`}/>)}
          {[35.9,35.8,35.7].map(lat=><path key={lat} d={`M20 ${detail(lat,76.48)[1]}H746`}/>)}
        </g>
        {peaks.slice(2).map(p=>{const [x,y]=detail(p.lat,p.lon);return <PeakMarker key={p.name} x={x} y={y} kind={p.kind}/>;})}
        <g stroke="#e3edf0" strokeWidth="1.5" fill="none"><path d="M254 67 284 46H300"/><path d="M439 269 408 225H393"/><path d="M495 326 530 295H546"/></g>
        <g fill="#fff" stroke="#213c49" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" fontWeight="700" fontSize="22">
          <text x="306" y="40">K2 · 8,611 m</text><text x="306" y="62" fontSize="17" fontWeight="500">No summer summit reported</text>
          <text x="389" y="206" textAnchor="end">Gasherbrum II</text><text x="389" y="229" textAnchor="end" fontSize="17" fontWeight="500">8,035 m · 21 July</text>
          <text x="550" y="271">Gasherbrum I</text><text x="550" y="293" fontSize="17" fontWeight="500">8,080 m · 1 August</text>
        </g>
        <g transform="translate(711 39)" fill="#e5eef0" textAnchor="middle"><text y="-12" fontWeight="700" fontSize="16">N</text><path d="M0 0 -7 24 0 18 7 24Z"/></g>
      </svg>
      <div className="kk26-legend"><span><i className="kk26-diamond"/>New route</span><span><i className="kk26-ring"/>No summer summit reported</span><span><i className="kk26-dot"/>Summit reported</span></div>
      <ul className="kk26-results" aria-label="Selected season results">
        {peaks.map(p=><li key={p.name}><i className={p.kind==="route"?"kk26-diamond":p.kind==="none"?"kk26-ring":"kk26-dot"}/><div><strong>{p.name}</strong><span>{p.elevation}</span></div><span>{p.outcome}</span></li>)}
      </ul>
      <p className="changabang-map-note">Original Himalayan Dispatch illustration. Peak markers use approximate published coordinates; decorative relief is schematic, not a topographic or navigational map. No political borders or climbing lines are plotted. Results are those reported by the article’s 29 December cutoff; Gasherbrum I reports differ. Coordinate sources: <a href="https://pahar.in/pahar/Books%20and%20Articles/Indian%20Subcontinent/1938%20Karakoram%20Nomenclature%20by%20Mason%20from%20GJ91%20s.pdf">Karakoram Conference Report</a> (Koz Sar), <a href="https://greenpaktourism.com/places/sosbun-brakk">Green Pakistan Tourism</a> (Sosbun Brakk), <a href="https://en.wikipedia.org/wiki/K2">K2 coordinates</a>, and AscentIndex (<a href="https://ascentindex.com/mountains/gasherbrum-i/">GI</a>, <a href="https://ascentindex.com/mountains/gasherbrum-ii/">GII</a>).</p>
    </div>
  </figure>;
}
