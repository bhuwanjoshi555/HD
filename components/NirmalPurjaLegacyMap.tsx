/** Original geographical atlas of the 2019 expedition objectives, not an ascent trace. */
type Phase = 1|2|3;
const peaks = [
  {name:"Annapurna I",alt:"8,091 m",day:"23 Apr",phase:1,lat:28.5958,lon:83.8208},
  {name:"Dhaulagiri I",alt:"8,167 m",day:"12 May",phase:1,lat:28.6967,lon:83.4942,revisited:true},
  {name:"Kangchenjunga",alt:"8,586 m",day:"15 May",phase:1,lat:27.7025,lon:88.1483},
  {name:"Everest",alt:"8,848.86 m",day:"22 May",phase:1,lat:27.9883,lon:86.9258},
  {name:"Lhotse",alt:"8,516 m",day:"22 May",phase:1,lat:27.9617,lon:86.9333},
  {name:"Makalu",alt:"8,485 m",day:"24 May",phase:1,lat:27.89,lon:87.0883},
  {name:"Nanga Parbat",alt:"8,125 m",day:"3 Jul",phase:2,lat:35.2386,lon:74.5892},
  {name:"Gasherbrum I",alt:"8,080 m",day:"15 Jul",phase:2,lat:35.7242,lon:76.6967},
  {name:"Gasherbrum II",alt:"8,034 m",day:"18 Jul",phase:2,lat:35.7575,lon:76.6542},
  {name:"K2",alt:"8,611 m",day:"24 Jul",phase:2,lat:35.8808,lon:76.5133},
  {name:"Broad Peak",alt:"8,051 m",day:"26 Jul",phase:2,lat:35.8108,lon:76.5683},
  {name:"Cho Oyu",alt:"8,188 m",day:"23 Sep",phase:3,lat:28.0942,lon:86.6608},
  {name:"Manaslu",alt:"8,163 m",day:"27 Sep",phase:3,lat:28.55,lon:84.5608,revisited:true},
  {name:"Shishapangma",alt:"8,027 m",day:"29 Oct",phase:3,lat:28.3525,lon:85.7792},
] as const;
const phaseColors:Record<Phase,string> = {1:"#f4cc8c",2:"#a7d4e4",3:"#8ed5b7"};
const west=(lat:number,lon:number)=>[65+(lon-74.4)*220,46+(36.02-lat)*270];
const east=(lat:number,lon:number)=>[55+(lon-83.15)*123,40+(28.9-lat)*150];
function Pin({x,y,phase}:{x:number;y:number;phase:Phase}){
  return <g transform={`translate(${x} ${y})`} fill={phaseColors[phase]} stroke="#183b46" strokeWidth="1.5">
    {phase===1?<circle r="5.5"/>:phase===2?<rect x="-5.5" y="-5.5" width="11" height="11" rx="1.5"/>:<path d="M0 -7 7 0 0 7 -7 0Z"/>}
  </g>;
}
function North({x,y}:{x:number;y:number}){
  return <g transform={`translate(${x} ${y})`} fill="#d4e3e6" textAnchor="middle"><text y="-11" fontWeight="700" fontSize="16">N</text><path d="M0 0 -7 24 0 18 7 24Z"/></g>;
}
const phases = [
  {phase:1 as const,period:"April–May",count:6},
  {phase:2 as const,period:"July",count:5},
  {phase:3 as const,period:"September–October",count:3},
];
export function NirmalPurjaLegacyMap(){
  return <figure className="route-figure">
    <div className="route-heading"><span>Project Possible · 2019</span><h3>Fourteen peaks across two great ranges</h3><p>The original three-phase expedition, 23 April–29 October 2019</p></div>
    <div className="np19-legend">{phases.map(p=><span key={p.phase}><i className={`np19-phase-${p.phase}`} aria-hidden="true"/>{p.period} · {p.count} objectives</span>)}</div>
    <div className="np19-map-heading">Western Himalaya and Karakoram</div>
    <svg className="changabang-map-art" viewBox="0 0 760 320" role="img" aria-labelledby="purja-2019-west-title purja-2019-west-desc">
      <title id="purja-2019-west-title">The five western objectives of Project Possible</title>
      <desc id="purja-2019-west-desc">North-up approximate locations of Nanga Parbat to the southwest, and K2, Broad Peak, Gasherbrum II and Gasherbrum I in the Karakoram to the northeast. All belong to the July phase of the 2019 expedition. No route or accident position is shown.</desc>
      <rect width="760" height="320" fill="#203e4b"/>
      <path fill="#486873" d="M0 190 44 162 89 174 132 143 179 148 222 100 261 111 313 68 350 76 394 45 434 63 469 36 511 48 551 22 586 53 625 45 664 74 710 63 760 88V222L710 203 667 224 626 206 583 228 547 194 509 228 467 219 432 249 393 234 349 263 315 244 265 284 221 265 177 298 131 281 85 311 44 296 0 318Z"/>
      <path fill="#7f9ba3" opacity=".75" d="M0 200 44 173 89 185 132 155 179 160 222 113 261 124 313 80 350 88 394 57 434 75 469 48 511 60 551 34 586 65 625 57 664 86 710 75 760 100V145L711 131 667 153 627 135 583 156 547 123 510 155 467 144 432 175 393 161 349 190 315 172 265 211 222 194 177 229 132 212 87 242 44 229 0 253Z"/>
      <path fill="#afc3c8" opacity=".6" d="M0 206 44 181 89 193 132 163 179 168 222 121 261 132 313 88 350 96 394 65 434 83 469 56 511 68 551 42 586 73 625 65 664 94 710 83 760 108V119L711 102 666 121 627 99 583 122 548 90 510 124 468 111 432 144 393 128 349 157 315 139 261 178 222 161 177 196 131 179 87 210 44 197 0 221Z"/>
      <g stroke="#b9cdd1" opacity=".32" strokeDasharray="3 5" fill="none">
        {[75,76,77].map(lon=><path key={lon} d={`M${west(36,lon)[0]} 10V300`}/>)}
        {[35.5,36].map(lat=><path key={lat} d={`M20 ${west(lat,74.4)[1]}H745`}/>)}
      </g>
      <g fill="#b8cdd3" fontSize="14">
        {[75,76,77].map(lon=><text key={lon} x={west(36,lon)[0]} y="311" textAnchor="middle">{lon}° E</text>)}
        {[35.5,36].map(lat=><text key={lat} x="12" y={west(lat,74.4)[1]-6}>{lat}° N</text>)}
      </g>
      <North x={711} y={32}/>
      <g fill="#d9e6e7" fontWeight="600" fontSize="17" letterSpacing="2"><text x="230" y="137">KARAKORAM</text><text x="16" y="286">WESTERN HIMALAYA</text></g>
      <g stroke="#e4eff0" strokeWidth="1.5" fill="none">
        <path d="M107 257 126 233H151"/>
        <path d="M530 84 506 54H479"/>
        <path d="M542 102 576 79H597"/>
        <path d="M561 117 533 161H507"/>
        <path d="M570 126 599 190H605"/>
      </g>
      {peaks.filter(p=>p.phase===2).map(p=>{const [x,y]=west(p.lat,p.lon);return <Pin key={p.name} x={x} y={y} phase={p.phase}/>;})}
      <g fill="#fff" stroke="#26434f" strokeWidth="4.5" paintOrder="stroke" strokeLinejoin="round" fontWeight="700" fontSize="20">
        <text x="155" y="230">Nanga Parbat</text><text x="473" y="52" textAnchor="end">K2</text>
        <text x="601" y="76">Broad Peak</text><text x="502" y="166" textAnchor="end">Gasherbrum II</text>
        <text x="609" y="195" fontSize="19">Gasherbrum I</text>
      </g>
    </svg>
    <div className="np19-map-heading">Central and eastern Himalaya</div>
    <svg className="changabang-map-art" viewBox="0 0 760 320" role="img" aria-labelledby="purja-2019-east-title purja-2019-east-desc">
      <title id="purja-2019-east-title">Nine Himalayan objectives of Project Possible</title>
      <desc id="purja-2019-east-desc">North-up map of Dhaulagiri, Annapurna, Manaslu, Shishapangma, Cho Oyu, Everest, Lhotse, Makalu and Kangchenjunga. Everest and Lhotse use one combined marker because they are very close. Dhaulagiri and Manaslu were revisited to satisfy later true-summit criteria. Phase colours differentiate spring and autumn objectives.</desc>
      <rect width="760" height="320" fill="#203e4b"/>
      <path fill="#496b73" d="M0 62 41 44 87 62 129 38 166 65 205 48 248 82 289 70 332 103 371 91 413 132 453 117 493 159 532 145 574 183 614 171 654 203 695 187 731 221 760 211V320H707L673 301 629 314 593 280 551 291 511 253 472 268 431 226 391 240 350 205 310 220 268 187 226 200 186 166 143 180 105 149 61 162 20 130 0 139Z"/>
      <path fill="#7c9d9c" opacity=".8" d="M0 74 41 56 87 74 129 50 166 77 205 60 248 94 289 82 332 115 371 103 413 144 453 129 493 171 532 157 574 195 614 183 654 215 695 199 731 233 760 223V266L731 275 694 244 654 259 614 229 574 242 532 204 493 219 453 177 413 192 371 151 332 163 289 131 248 143 205 109 166 126 129 99 87 123 41 105 0 123Z"/>
      <path fill="#b5ccc6" opacity=".65" d="M0 83 41 65 87 83 129 59 166 86 205 69 248 103 289 91 332 124 371 112 413 153 453 138 493 180 532 166 574 204 614 192 654 224 695 208 731 242 760 232V245L730 255 695 222 654 238 614 206 574 220 532 182 493 197 453 155 413 170 371 129 332 141 289 108 248 120 205 86 166 103 129 76 87 100 41 82 0 100Z"/>
      <g stroke="#b9cdd1" opacity=".32" strokeDasharray="3 5" fill="none">
        {[84,85,86,87,88].map(lon=><path key={lon} d={`M${east(28.9,lon)[0]} 10V300`}/>)}
        {[28.5,28,27.5].map(lat=><path key={lat} d={`M20 ${east(lat,83.15)[1]}H745`}/>)}
      </g>
      <g fill="#b8cdd3" fontSize="14">
        {[84,85,86,87,88].map(lon=><text key={lon} x={east(28.9,lon)[0]} y="311" textAnchor="middle">{lon}° E</text>)}
        {[28.5,28,27.5].map(lat=><text key={lat} x="12" y={east(lat,83.15)[1]-6}>{lat}° N</text>)}
      </g>
      <North x={711} y={32}/>
      <g stroke="#e4eff0" strokeWidth="1.5" fill="none">
        <path d="M97 71 77 43H45"/>
        <path d="M138 86 119 127H104"/>
        <path d="M229 92 248 62H268"/>
        <path d="M378 122 394 93H416"/>
        <path d="M487 161 472 148H451"/>
        <path d="M520 179 541 143H558"/>
        <path d="M539 192 523 243H497"/>
        <path d="M670 218 650 258H630"/>
      </g>
      {peaks.filter(p=>p.phase!==2&&p.name!=="Lhotse").map(p=>{const [x,y]=east(p.name==="Everest"?27.975:p.lat,p.name==="Everest"?86.9296:p.lon);return <Pin key={p.name} x={x} y={y} phase={p.phase}/>;})}
      <g fill="#fff" stroke="#26434f" strokeWidth="4.5" paintOrder="stroke" strokeLinejoin="round" fontWeight="700" fontSize="19">
        <text x="45" y="35">Dhaulagiri I*</text>
        <text x="101" y="146" textAnchor="middle">Annapurna I</text>
        <text x="272" y="59">Manaslu*</text>
        <text x="420" y="88">Shishapangma</text>
        <text x="447" y="145" textAnchor="end">Cho Oyu</text>
        <text x="563" y="139">Everest · Lhotse</text>
        <text x="493" y="247" textAnchor="end">Makalu</text>
        <text x="626" y="279" textAnchor="end">Kangchenjunga</text>
      </g>
    </svg>
    <div className="np19-phase-list">
      {phases.map(p=><section key={p.phase} className="np19-phase">
        <h4><i className={`np19-phase-${p.phase}`} aria-hidden="true"/>{p.period}<span>{p.count} peaks</span></h4>
        <ol>{peaks.filter(peak=>peak.phase===p.phase).map(peak=><li key={peak.name}><span><strong>{peak.name}{"revisited" in peak?"*":""}</strong><small>{peak.alt}</small></span><time>{peak.day}</time></li>)}</ol>
      </section>)}
    </div>
    <figcaption className="route-caption">Original Himalayan Dispatch illustration. The two regional views use different scales, approximate published summit coordinates and schematic relief. They show the 2019 objectives and originally reported dates, not GPS traces, climbing lines, accident locations or political boundaries. *Dhaulagiri and Manaslu were revisited in 2021 to meet later true-summit criteria; the original 189-day legacy achievement is not the subsequent verified speed record. Sources: <a href="https://www.nimsdai.com/project-possible">Project Possible</a>, <a href="https://www.dreamwanderlust.com/news/nirmal-purja-scripted-history-by-summiting-all-14-eight-thousanders-in-just-189-days">2019 expedition chronology</a>, <a href="https://8000ers.com/cms/en/8000ers-mainmenu-205.html">8000ers.com geographic data</a> and <a href="https://www.guinnessworldrecords.com/news/2023/9/reclassifying-the-8000ers-758542">Guinness World Records true-summit criteria</a>.</figcaption>
  </figure>;
}
