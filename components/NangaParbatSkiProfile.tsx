/** An altitude profile of reported milestones, not geographic terrain or a GPS track. */
export function NangaParbatSkiProfile() {
  return (
    <figure className="nanga-profile" aria-labelledby="nanga-profile-title">
      <div className="nanga-profile-header">
        <h3 id="nanga-profile-title">From base camp to the end of the snow</h3>
        <p>28–30 June 2026 · reported elevations</p>
      </div>
      <div className="nanga-profile-plot">
        <svg viewBox="0 0 540 290" role="img" aria-labelledby="nanga-altitude-title nanga-altitude-desc">
          <title id="nanga-altitude-title">Nanga Parbat ascent and ski descent altitude profile</title>
          <desc id="nanga-altitude-desc">Base camp 4,200 metres, Camp II 6,200 metres, Camp III 6,850 metres, summit 8,126 metres, ski endpoint approximately 4,400 metres. The horizontal spacing is schematic.</desc>
          {[{label:"8,000",y:42},{label:"7,000",y:91},{label:"6,000",y:140},{label:"5,000",y:189},{label:"4,000",y:238}].map(({label,y})=>(
            <g key={label}>
              <line x1="57" y1={y} x2="521" y2={y} stroke="#d8e4e2" strokeDasharray="4 4"/>
              <text x="49" y={y+4} textAnchor="end" fontSize="11" fill="#4a625b">{label} m</text>
            </g>
          ))}
          <path d="M80 228 L190 130 L290 98 L365 36 L507 218 L507 238 L80 238 Z" fill="#e2ece8"/>
          <path d="M80 228 L190 130 L290 98 L365 36" fill="none" stroke="#215d50" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M365 36 L507 218" fill="none" stroke="#b45d2f" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 5"/>
          {[{x:80,y:228},{x:190,y:130},{x:290,y:98},{x:365,y:36},{x:507,y:218}].map((p,i)=>(
            <circle key={p.x} cx={p.x} cy={p.y} r="5" fill={i===4?"#b45d2f":"#215d50"} stroke="#fff" strokeWidth="1.8"/>
          ))}
          <g fill="#173c32" fontSize="13" fontWeight="700">
            <text x="70" y="207">4,200</text>
            <text x="190" y="115" textAnchor="middle">6,200</text>
            <text x="279" y="83" textAnchor="end">6,850</text>
            <text x="365" y="21" textAnchor="middle">8,126</text>
            <text x="520" y="203" textAnchor="end">≈4,400</text>
          </g>
          <g fontSize="11" fill="#486059">
            <text x="80" y="257" textAnchor="middle">Base camp</text>
            <text x="190" y="257" textAnchor="middle">Camp II</text>
            <text x="290" y="257" textAnchor="middle">Camp III</text>
            <text x="365" y="257" textAnchor="middle">Summit</text>
            <text x="507" y="257" textAnchor="middle">Ski end</text>
            <text x="80" y="276" textAnchor="middle">28 Jun</text>
            <text x="290" y="276" textAnchor="middle">29 Jun</text>
            <text x="437" y="276" textAnchor="middle">30 Jun</text>
          </g>
        </svg>
      </div>
      <div className="nanga-profile-key"><span><i /> Ascent</span><span><i /> Continuous ski descent</span></div>
      <p className="nanga-profile-summary"><strong>More than 3,700 m</strong> of vertical ski descent.</p>
      <figcaption>Altitude milestones from the expedition's published account. Horizontal spacing is schematic; this is not a GPS track or navigational map.</figcaption>
    </figure>
  );
}
