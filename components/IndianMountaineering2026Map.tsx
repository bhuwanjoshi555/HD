/** Original north-up locator, using published positions of known objectives only. */
const locations = [
  { name:"Nun–Kun", region:"Ladakh · Suru Valley", lat:34.0, lon:76.04, kind:"summit", detail:"Kun 7,077 m · 15 Aug; Nun 7,135 m · 31 Aug" },
  { name:"Tharang II", region:"Himachal Pradesh · Miyar Valley", lat:32.83756, lon:76.945, kind:"route", detail:"6,027 m (GPS) · new route, 22 Sep" },
  { name:"Chamser–Lungser area", region:"Ladakh · near Tso Moriri", lat:32.933, lon:78.4572, kind:"area", detail:"One of three areas named in the NIMAS announcement; 20 reported first ascents across the expedition" },
  { name:"Kamet–Abi Gamin", region:"Uttarakhand · Garhwal", lat:30.9265, lon:79.597, kind:"summit", detail:"Abi Gamin 7,355 m · 17 Sep; Kamet 7,756 m · 21 Sep" },
  { name:"Tenchenkhang", region:"Sikkim · near Yuksam", lat:27.5333, lon:88.2167, kind:"summit", detail:"6,010 m · local mountain guides, 7 Oct" },
] as const;
const project = (lat:number,lon:number) => [64+(lon-75)*46,30+(34.65-lat)*54];
type Kind = typeof locations[number]["kind"];
function Marker({x,y,kind}:{x:number;y:number;kind:Kind}) {
  return <g transform={`translate(${x} ${y})`}>
    {kind==="area" ? <><circle r="15" fill="#e3b77d" fillOpacity=".25" stroke="#9b591b" strokeWidth="2" strokeDasharray="4 3"/><circle r="4" fill="#9b591b"/></> :
      kind==="route" ? <path d="M0-8 8 0 0 8-8 0Z" fill="#ad6a28" stroke="#fff" strokeWidth="2"/> :
      <circle r="7" fill="#246657" stroke="#fff" strokeWidth="2"/>}
  </g>;
}

export function IndianMountaineering2026Map() {
  return <figure className="route-figure">
    <div className="route-heading"><span>Indian mountaineering · 2026</span><h3>From Ladakh to Sikkim</h3><p>Selected expedition objectives across four mountain regions</p></div>
    <svg className="changabang-map-art" viewBox="0 0 760 455" role="img" aria-labelledby="india-2026-map-title india-2026-map-desc">
      <title id="india-2026-map-title">Selected Indian mountaineering expedition locations in 2026</title>
      <desc id="india-2026-map-desc">Original north-up locator of Nun and Kun in Ladakh, Tharang II in Himachal Pradesh, the Chamser–Lungser area in Ladakh, Kamet and Abi Gamin in Uttarakhand, and Tenchenkhang in Sikkim. Nun and Kun and Kamet and Abi Gamin are paired markers because of their proximity. The NIMAS marker is an area reference, not one of the reported first ascents, and no positions are assigned to unidentified peaks or Delta-41.</desc>
      <defs><linearGradient id="ind26-paper" x2="0" y2="1"><stop stopColor="#e9f0eb"/><stop offset="1" stopColor="#dce6df"/></linearGradient></defs>
      <rect width="760" height="455" fill="url(#ind26-paper)"/>
      {/* Decorative bands suggest the mountain arc only, not surveyed contours. */}
      <path fill="#a5bcb2" d="M0 16 44 25 74 7 110 37 151 22 179 51 222 57 251 94 300 115 328 141 369 155 400 184 445 205 472 222 506 251 547 270 584 280 612 308 655 310 696 331 724 321 760 337V455H686L646 431 605 432 567 408 527 393 481 353 442 342 399 313 359 295 318 266 282 243 244 222 208 187 171 167 148 137 106 125 75 93 37 102 0 72Z"/>
      <path fill="#c9d8cf" d="M0 29 44 38 74 20 110 50 151 35 179 64 222 70 251 107 300 128 328 154 369 168 400 197 445 218 472 235 506 264 547 283 584 293 612 321 655 323 696 344 724 334 760 350V413L721 393 697 401 654 382 615 387 580 358 540 350 504 332 471 306 428 289 389 260 349 245 307 215 276 197 236 176 207 143 171 130 146 102 110 96 74 66 43 77 0 53Z"/>
      <path fill="#ecf1eb" d="M0 37 44 47 74 30 110 59 151 44 179 73 222 80 251 117 300 138 328 164 369 178 400 207 445 228 472 245 506 274 547 293 584 303 612 331 655 333 696 354 724 344 760 360V377L723 362 695 373 654 352 613 359 582 327 545 321 507 300 478 278 436 259 396 231 361 215 322 192 288 169 248 149 221 117 179 103 150 74 112 86 75 52 45 63 0 44Z"/>
      <g stroke="#688b7e" strokeWidth="1" strokeDasharray="3 6" opacity=".43">
        {[76,79,82,85,88].map(lon=><path key={lon} d={`M${project(34.65,lon)[0]} 5V425`}/>)}
        {[34,32,30,28].map(lat=><path key={lat} d={`M31 ${project(lat,75)[1]}H750`}/>)}
      </g>
      <g fill="#526c61" fontSize="14" fontWeight="500">
        {[76,79,82,85,88].map(lon=><text key={lon} x={project(34.65,lon)[0]} y="444" textAnchor="middle">{lon}° E</text>)}
        {[34,32,30,28].map(lat=><text key={lat} x="12" y={project(lat,75)[1]-12}>{lat}° N</text>)}
      </g>
      <g transform="translate(710 38)" fill="#294b41" textAnchor="middle"><text y="-11" fontWeight="700" fontSize="17">N</text><path d="M0 0 -7 25 0 19 7 25Z"/><path d="M0 19V39" stroke="#294b41" strokeWidth="1.5"/></g>
      <g fill="#58776a" fontSize="17" fontWeight="700" letterSpacing="1.2">
        <text x="190" y="30">LADAKH</text>
        <text x="56" y="221">HIMACHAL PRADESH</text>
        <text x="204" y="308">UTTARAKHAND</text>
        <text x="700" y="393" textAnchor="middle">SIKKIM</text>
        <text x="420" y="358" transform="rotate(28 420 358)" fontSize="15" letterSpacing="3">HIMALAYAN ARC</text>
      </g>
      <g fill="none" stroke="#425c55" strokeWidth="1.7" strokeLinecap="round">
        <path d="M112 65 95 42H69"/>
        <path d="M153 128 126 165H95"/>
        <path d="M223 123 255 80H283"/>
        <path d="M275 231 306 205H325"/>
        <path d="M672 414 646 377H624"/>
      </g>
      {locations.map(p=>{const [x,y]=project(p.lat,p.lon);return <Marker key={p.name} x={x} y={y} kind={p.kind}/>;})}
      <g fill="#193c35" stroke="#eff4ee" strokeWidth="4.5" paintOrder="stroke" strokeLinejoin="round" fontWeight="700" fontSize="21">
        <text x="65" y="22" textAnchor="middle">Nun–Kun</text><text x="65" y="42" textAnchor="middle" fontSize="15" fontWeight="500">August</text>
        <text x="91" y="180" textAnchor="middle">Tharang II</text><text x="91" y="198" textAnchor="middle" fontSize="15" fontWeight="500">22 September</text>
        <text x="288" y="66">Chamser–Lungser</text><text x="288" y="86" fontSize="15" fontWeight="500">NIMAS area reference</text>
        <text x="330" y="201">Kamet–Abi Gamin</text><text x="330" y="222" fontSize="15" fontWeight="500">September</text>
        <text x="620" y="355" textAnchor="end">Tenchenkhang</text><text x="620" y="375" textAnchor="end" fontSize="15" fontWeight="500">7 October</text>
      </g>
    </svg>
    <div className="ind26-key"><span><i className="ind26-summit"/>Reported summit</span><span><i className="ind26-route"/>New route</span><span><i className="ind26-area"/>Expedition area reference</span></div>
    <div className="ind26-regions" aria-label="Geographic index of reported expedition objectives">
      {locations.map(p=><div key={p.name} className="ind26-region"><i className={`ind26-${p.kind}`} aria-hidden="true"/><div><strong>{p.name}</strong><span className="ind26-region-label">{p.region}</span><p>{p.detail}</p></div></div>)}
    </div>
    <figcaption className="route-caption">Original Himalayan Dispatch illustration. Markers use approximate published locations; terrain is schematic, not a topographic or navigational map. Paired summits are grouped for readability. The Chamser–Lungser marker locates the area only, not an individual first ascent. Gyama Nala, Chokula, Delta-41 and the unnamed Lahaul peak are not plotted because their individual expedition locations are not established by the cited reports. No political boundaries or climbing routes are shown. Location sources: <a href="https://himalayanclub.org/hj/73/9/nun-mountain-king-of-the-suru-valley/">Himalayan Journal (Nun–Kun)</a>; <a href="https://publications.americanalpineclub.org/articles/13201214232">American Alpine Journal (Tharang II)</a>; <a href="https://www.openstreetmap.org/node/1659348386">OpenStreetMap contributors (Chamser–Lungser area)</a>; <a href="https://en.wikipedia.org/wiki/Kamet">Kamet and Abi Gamin coordinates</a>; <a href="https://www.dreamwanderlust.com/download/Reduction_of_peak_fee_2020.pdf">peak fee list (Tenchenkhang)</a>. Expedition results follow the reports linked below.</figcaption>
  </figure>;
}
