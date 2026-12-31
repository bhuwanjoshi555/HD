/** Dated editorial locator, not a risk map, forecast or navigation aid. */
const points = [
  {name:"Gurez",lat:34.5970,lon:74.8394,kind:"incident"},
  {name:"Sonamarg",lat:34.3037,lon:75.2982,kind:"incident"},
  {name:"Churah, Chamba",lat:32.8329,lon:76.1571,kind:"incident"},
  {name:"Sissu",lat:32.4741,lon:77.1270,kind:"snow"},
  {name:"Uttarkashi",lat:30.7268,lon:78.4354,kind:"warning"},
  {name:"Rudraprayag",lat:30.2844,lon:78.9811,kind:"warning"},
  {name:"Chamoli",lat:30.2937,lon:79.5603,kind:"warning"},
  {name:"Bageshwar",lat:29.8404,lon:79.7694,kind:"warning"},
  {name:"Pithoragarh",lat:29.5829,lon:80.2182,kind:"warning"},
] as const;
type Kind = typeof points[number]["kind"];
const project=(lat:number,lon:number)=>[70+(lon-74.5)*84,30+(34.9-lat)*100];
function Marker({x,y,kind}:{x:number;y:number;kind:Kind}){
  return <g transform={`translate(${x} ${y})`}>
    {kind==="incident"?<circle r="7" fill="#a84c42" stroke="#fff5ee" strokeWidth="2"/> :
      kind==="snow"?<rect x="-6" y="-6" width="12" height="12" rx="1.5" fill="#437e92" stroke="#fff" strokeWidth="2"/> :
      <path d="M0-8 8 0 0 8-8 0Z" fill="#fff5da" stroke="#a46b22" strokeWidth="2.5"/>}
  </g>;
}
export function HimalayanAvalanche2026Map(){
  return <figure className="route-figure">
    <div className="route-heading"><span>Western Himalayas · 29 December 2026</span><h3>Reported incidents and warning districts</h3><p>Dated snapshot from the original dispatch, not a live forecast</p></div>
    <svg className="changabang-map-art" viewBox="0 0 760 615" role="img" aria-labelledby="avalanche-2026-map-title avalanche-2026-map-desc">
      <title id="avalanche-2026-map-title">Reported avalanche incidents, snow disruption and warning district reference locations on 29 December 2026</title>
      <desc id="avalanche-2026-map-desc">North-up editorial locator of four reported incident or disruption areas and five Uttarakhand district headquarters. Gurez, Sonamarg and Churah are marked as reported avalanche areas. Sissu is marked as snow disruption only. Uttarkashi, Rudraprayag, Chamoli, Bageshwar and Pithoragarh have hollow amber diamonds identifying their district headquarters for reference only, not avalanche locations or warning coverage. The warning applied above 2900 metres and the specified period ended at 5 pm on 29 December 2026. No precise slide locations or boundaries are mapped.</desc>
      <defs><linearGradient id="av26-background" x2=".8" y2="1"><stop stopColor="#e7eef0"/><stop offset="1" stopColor="#f0f3ef"/></linearGradient></defs>
      <rect width="760" height="615" fill="url(#av26-background)"/>
      {/* Decorative, abstract mountain bands; not contours or warning polygons. */}
      <path fill="#b5cbd0" d="M0 24 36 41 78 18 123 46 166 37 204 82 245 96 271 138 310 148 340 188 383 203 412 245 451 262 480 302 515 334 540 377 578 398 606 437 648 467 680 502 720 512 760 557V615H608L574 587 538 560 510 524 466 493 441 448 407 416 374 364 330 352 302 310 260 295 233 255 198 240 164 192 132 182 89 135 45 141 0 109Z"/>
      <path fill="#d0dfe1" d="M0 35 36 52 78 29 123 57 166 48 204 93 245 107 271 149 310 159 340 199 383 214 412 256 451 273 480 313 515 345 540 388 578 409 606 448 648 478 680 513 720 523 760 568V615H690L651 587 615 552 579 524 550 486 509 460 482 414 444 395 412 348 376 337 345 295 308 287 284 246 246 232 219 189 179 172 147 129 110 116 76 75 36 93 0 73Z"/>
      <path fill="#f4f8f7" d="M0 42 36 60 78 37 123 65 166 56 204 101 245 115 271 157 310 167 340 207 383 222 412 264 451 281 480 321 515 353 540 396 578 417 606 456 648 486 680 521 720 531 760 576V594L719 550 680 540 645 506 606 478 575 440 538 420 513 377 480 345 450 306 411 290 379 248 339 234 308 194 272 184 244 141 205 129 163 84 123 93 78 65 36 79 0 59Z"/>
      <g fill="none" stroke="#809ba3" strokeWidth="1" strokeDasharray="3 6" opacity=".42">
        {[75,76,77,78,79,80,81,82].map(lon=><path key={lon} d={`M${project(34.9,lon)[0]} 12V590`}/>)}
        {[34,33,32,31,30].map(lat=><path key={lat} d={`M23 ${project(lat,74.5)[1]}H750`}/>)}
      </g>
      <g fill="#526d73" fontSize="14">
        {[75,76,77,78,79,80,81,82].map(lon=><text key={lon} x={project(34.9,lon)[0]} y="607" textAnchor="middle">{lon}° E</text>)}
        {[34,33,32,31,30].map(lat=><text key={lat} x="10" y={project(lat,74.5)[1]-6}>{lat}° N</text>)}
      </g>
      <g transform="translate(711 40)" fill="#294e55" textAnchor="middle"><text y="-12" fontWeight="700" fontSize="17">N</text><path d="M0 0 -7 25 0 19 7 25Z"/><path d="M0 19V39" stroke="#294e55" strokeWidth="1.5"/></g>
      <g fill="#567279" letterSpacing="1.5" fontWeight="700" fontSize="18">
        <text x="178" y="163">JAMMU &amp; KASHMIR</text>
        <text x="211" y="366">HIMACHAL PRADESH</text>
        <text x="460" y="399">UTTARAKHAND</text>
      </g>
      <g fill="none" stroke="#4e676c" strokeWidth="1.6" strokeLinecap="round">
        <path d="M99 60 115 35H130"/><path d="M137 90 155 91H172"/>
        <path d="M209 237 190 205H178"/><path d="M291 273 318 248H335"/>
        <path d="M401 447 382 424H367"/><path d="M446 492 420 480H404"/>
        <path d="M495 491 525 465H543"/><path d="M513 536 477 544H455"/>
        <path d="M550 562 577 569H595"/>
      </g>
      {points.map(p=>{const [x,y]=project(p.lat,p.lon);return <Marker key={p.name} x={x} y={y} kind={p.kind}/>;})}
      <g fill="#263f45" stroke="#f4f7f5" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" fontSize="20" fontWeight="700">
        <text x="135" y="33">Gurez</text><text x="177" y="97">Sonamarg</text>
        <text x="175" y="201" textAnchor="end">Churah, Chamba</text><text x="175" y="222" textAnchor="end" fontSize="15" fontWeight="500">Area reference</text>
        <text x="340" y="247">Sissu</text><text x="340" y="268" fontSize="15" fontWeight="500">Snow disruption</text>
        <text x="363" y="420" textAnchor="end">Uttarkashi</text>
        <text x="400" y="478" textAnchor="end">Rudraprayag</text>
        <text x="548" y="464">Chamoli</text>
        <text x="451" y="548" textAnchor="end">Bageshwar</text>
        <text x="600" y="574">Pithoragarh</text>
      </g>
    </svg>
    <div className="av26-key">
      <span><i className="av26-incident"/>Reported avalanche area</span>
      <span><i className="av26-snow"/>Snow disruption</span>
      <span><i className="av26-warning"/>Warning district reference (HQ only)</span>
    </div>
    <div className="av26-report">
      <section><h4><i className="av26-incident"/>Jammu &amp; Kashmir</h4><p>Sonamarg: evacuations and disrupted access. Gurez: recovery operations. Markers represent the named areas rather than individual slides.</p></section>
      <section><h4><i className="av26-incident"/>Himachal Pradesh</h4><p>Churah, Chamba: search for missing forest workers. <span className="av26-inline"><i className="av26-snow"/>Sissu: stranded travellers and vehicles assisted.</span></p></section>
      <section className="av26-warning-panel"><h4><i className="av26-warning"/>Uttarakhand · reported orange warning</h4><p className="av26-warning-dates">28 December, 5 p.m. – 29 December, 5 p.m. IST</p><p>Applied only to terrain above 2,900 m in Uttarkashi, Rudraprayag, Chamoli, Bageshwar and Pithoragarh districts. The specified warning period ended on 29 December; this does not mean the terrain became safe. For current conditions, consult newer official bulletins.</p></section>
    </div>
    <figcaption className="route-caption">Original Himalayan Dispatch illustration. This historical snapshot follows the source reports available when the 29 December dispatch was prepared. Locations are approximate: Gurez uses Dawar as its area reference, Churah uses Tissa, and amber diamonds mark district headquarters (Chamoli uses Gopeshwar), not avalanche sites or warning extents. Decorative relief is schematic; no political or district boundaries, exact avalanche locations, safe areas or travel routes are plotted. Not a live hazard map or forecast. Location references: <a href="https://www.findlatitudeandlongitude.com/l/Dawar%252C%2BGurez%252C%2BBandipore%2BDistrict%252C%2BJammu%2BAnd%2BKashmir%252C%2B193503%252C%2BIndia/7561735/">Dawar</a>, <a href="https://www.geonames.org/1255793/sonamarg.html">GeoNames (Sonamarg)</a>, <a href="https://mapcarta.com/14854314">Tissa</a>, <a href="https://hpforest.gov.in/storage/files/1/pdf/Revised%20Master%20Plan%20Report%2017.09.2024.pdf">Himachal Pradesh Forest Department (Sissu)</a>, and <a href="https://cdnbbsr.s3waas.gov.in/s373f490f3f868edbcd80b5d3f7cedc403/uploads/2025/01/202501271575658752.pdf">Bureau of Energy Efficiency district coordinate table</a>. Warning source: <a href="https://www.theweek.in/wire-updates/national/2026/12/28/orange-alert-for-avalanches-issued-for-five-districts-of-uttarakhand.amp.html">PTI, 28 December</a>. Other incident sources appear below.</figcaption>
  </figure>;
}
