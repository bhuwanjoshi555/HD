/** Relative summit locations independently plotted from Sträng's published coordinates. */
const summits = [
  { name: "Peak 5,177 m", date: "6 Oct", lat: 30 + 20/60 + 49.82/3600, lon: 82 + 3/60 + 54.82/3600 },
  { name: "Peak 5,227 m", date: "10 Oct", lat: 30 + 7/60 + 50.86/3600, lon: 81 + 41/60 + 56.58/3600 },
  { name: "Daara · 5,337 m", date: "18 Oct", lat: 30 + 7/60 + 9.36/3600, lon: 81 + 41/60 + 21.15/3600 }
];
const x = (lon: number) => 38 + (lon - 81.65) * 880;
const y = (lat: number) => 25 + (30.38 - lat) * 1018;
const p = summits.map(s => ({...s,x:x(s.lon),y:y(s.lat)}));

export function Humla2026Peaks() {
  return <figure className="nanga-profile" aria-labelledby="humla-plot-title">
    <div className="nanga-profile-header">
      <h3 id="humla-plot-title">Three summits in Humla</h3>
      <p>6–18 October 2026 · reported summit coordinates</p>
    </div>
    <div className="nanga-profile-plot">
      <svg viewBox="0 0 540 365" role="img" aria-labelledby="humla-svg-title humla-svg-desc">
        <title id="humla-svg-title">Relative locations of the three reported Humla summits</title>
        <desc id="humla-svg-desc">Peak 5,177 metres lies northeast of Peak 5,227 metres and Daara, which are close together. All positions use summit coordinates published by the climbers.</desc>
        <rect x="38" y="25" width="414" height="306" rx="8" fill="#e2ece8" stroke="#b1c7be"/>
        {[81.7,81.8,81.9,82,82.1].map(lon => <g key={lon}><line x1={x(lon)} x2={x(lon)} y1="25" y2="331" stroke="#b1c7be" strokeDasharray="4 5"/><text x={x(lon)} y="351" textAnchor="middle" fontSize="11" fill="#486059">{lon.toFixed(1)}° E</text></g>)}
        {[30.1,30.2,30.3].map(lat => <g key={lat}><line x1="38" x2="452" y1={y(lat)} y2={y(lat)} stroke="#b1c7be" strokeDasharray="4 5"/><text x="34" y={y(lat)+4} textAnchor="end" fontSize="11" fill="#486059">{lat.toFixed(1)}°</text></g>)}
        <g fill="#173c32" fontSize="12" fontWeight="700">
          <path d="M492 66 L492 34 L486 45 M492 34 L498 45" fill="none" stroke="#215d50" strokeWidth="2"/>
          <text x="492" y="25" textAnchor="middle">N</text>
        </g>
        <g stroke="#215d50" strokeWidth="1.5" fill="none">
          <path d={`M${p[0].x} ${p[0].y} L${p[0].x-24} ${p[0].y+30} H286`}/>
          <path d={`M${p[1].x} ${p[1].y} L147 234 H168`}/>
          <path d={`M${p[2].x} ${p[2].y} L147 303 H168`}/>
        </g>
        {p.map((s,i) => <circle key={s.name} cx={s.x} cy={s.y} r="5.4" fill={i===2?"#b45d2f":"#215d50"} stroke="#fff" strokeWidth="1.5"/>)}
        <g fill="#173c32" fontSize="15" fontWeight="700">
          <text x="280" y={p[0].y+34} textAnchor="end">{p[0].name}</text>
          <text x="174" y="238">{p[1].name}</text>
          <text x="174" y="307">{p[2].name}</text>
        </g>
        <g fill="#486059" fontSize="13">
          <text x="280" y={p[0].y+52} textAnchor="end">{p[0].date}</text>
          <text x="174" y="256">{p[1].date} · PD+</text>
          <text x="174" y="325">{p[2].date} · M6</text>
        </g>
      </svg>
    </div>
    <figcaption>Summit positions and dates from <a href="https://www.strang.se/en/2026/11/16/finding-new-lines-in-western-nepal/" target="_blank" rel="noopener noreferrer">the expedition report</a>. The graphic shows relative locations, not terrain, borders or climbing routes. The first-ascent claims and Daara name remain provisional.</figcaption>
  </figure>;
}
