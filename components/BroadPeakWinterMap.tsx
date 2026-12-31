/** Original, schematic western view of Broad Peak. Not either team's GPS track. */
export function BroadPeakWinterMap() {
  const route = "M108 365 146 346 172 326 207 303 234 275 258 258 292 248 317 231 346 208 365 194 388 177 417 153 445 140 470 123 498 108 520 98 548 101 572 90 596 84 630 68";
  return (
    <figure className="route-figure expedition-geography">
      <div className="route-heading">
        <span>Winter 2026–27 · Karakoram</span>
        <h3>Broad Peak: the western route</h3>
        <p>5-stage schematic of the established normal route</p>
      </div>
      <svg className="changabang-map-art" viewBox="0 0 760 430" role="img" aria-labelledby="broad-peak-winter-map-title broad-peak-winter-map-desc">
        <title id="broad-peak-winter-map-title">Broad Peak’s western face and normal route</title>
        <desc id="broad-peak-winter-map-desc">Illustrative western panorama, with Broad Peak North and Central to the left of the col, the rocky foresummit and main summit to the right. The dashed route starts at base camp, reaches the western slopes and upper basin, then gains the col and summit ridge. The main summit stands at 8051 metres. The line illustrates the established route, not winter expedition progress or a recorded track. Relief and distances are schematic.</desc>
        <defs>
          <linearGradient id="bp-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#203e52"/><stop offset=".7" stopColor="#90aebc"/><stop offset="1" stopColor="#d9e3e0"/></linearGradient>
          <linearGradient id="bp-rock" x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#b6c9ce"/><stop offset=".5" stopColor="#78919e"/><stop offset="1" stopColor="#304f60"/></linearGradient>
          <linearGradient id="bp-snow" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#f2f5f1"/><stop offset=".55" stopColor="#d3e2e3"/><stop offset="1" stopColor="#9ab8c1"/></linearGradient>
          <linearGradient id="bp-glacier" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e7efee"/><stop offset=".5" stopColor="#b9d2d9"/><stop offset="1" stopColor="#799eaf"/></linearGradient>
        </defs>
        <rect width="760" height="430" fill="url(#bp-sky)"/>
        {/* Far Karakoram ridges; no measured terrain is implied. */}
        <path fill="#8ea9b6" d="M0 151 43 92 81 124 125 80 171 127 214 102 261 138 306 82 351 126 395 96 438 139 482 102 530 134 573 98 615 125 663 82 708 127 760 90V341H0Z"/>
        <path fill="#c9d9dc" d="M0 151 43 92 81 124 125 80 171 127 153 136 125 101 81 146 44 112 0 177Z M615 125 663 82 708 127 760 90V111L709 148 663 102 626 145Z"/>
        {/* Broad Peak's linked northern, central and main summits viewed from the west. */}
        <path fill="url(#bp-rock)" d="M23 299 50 264 75 227 107 199 127 173 146 142 173 163 194 185 221 163 251 135 282 120 322 94 350 117 379 135 417 153 445 140 470 123 498 108 520 98 548 101 572 90 596 84 630 68 654 101 675 121 699 162 729 188 760 233V408L661 389 570 383 469 377 380 359 280 383 182 382 91 355Z"/>
        <path fill="url(#bp-snow)" d="M23 299 50 264 75 227 107 199 127 173 146 142 173 163 194 185 221 163 251 135 282 120 322 94 312 152 286 209 258 258 213 299 166 334 107 349 91 355Z"/>
        <path fill="#7894a0" d="M146 142 173 163 194 185 221 163 251 135 282 120 267 153 238 187 215 221 195 275 168 296 149 254 161 210Z"/>
        <path fill="#eef3ef" d="M146 142 173 163 194 185 221 163 251 135 282 120 322 94 310 116 290 132 258 151 227 184 194 207 166 183Z"/>
        <path fill="#d4e2e2" d="m130 176-24 35-28 29-23 38 41-29 33-35 13-23Z"/>
        <path fill="url(#bp-snow)" d="M322 94 350 117 379 135 417 153 445 140 470 123 498 108 520 98 548 101 572 90 596 84 630 68 610 116 582 148 556 197 512 224 484 262 436 290 380 321 315 332 253 344 182 382 201 329 234 275 258 258 292 248 317 231 333 201 329 159Z"/>
        <path fill="#e8efee" d="M322 94 350 117 379 135 417 153 445 140 470 123 498 108 520 98 548 101 572 90 596 84 630 68 610 94 578 108 549 120 523 116 501 128 474 145 445 158 418 171 373 149 344 137Z"/>
        <path fill="#5d7886" d="m322 121-16 51-21 43-27 43 34-22 22-40 16-35Z"/>
        <path fill="#738e9b" d="m362 154-11 47-25 40-17 36 35-30 20-40 11-38Z"/>
        <path fill="#e7efef" d="M272 253 307 239 345 213 365 196 388 177 417 153 407 194 383 225 344 250 309 263Z"/>
        <path fill="#9eb9c2" d="M272 253 307 239 345 213 365 196 388 177 417 153 401 202 381 226 337 256 309 271 281 273Z"/>
        <path fill="#dbe8e9" d="M272 253 307 239 345 213 365 196 388 177 417 153 408 178 388 196 368 215 338 237 308 253 280 261Z"/>
        <path fill="#4c6979" d="M630 68 654 101 675 121 699 162 729 188 760 233V408L661 389 621 336 610 281 585 237 607 180 614 121Z"/>
        <path fill="#eaf1ee" d="m630 68 24 33 21 20 24 41 30 26 31 45v20l-45-47-27-26-27-42-22-19Z"/>
        <path fill="#728c98" d="m520 133-26 45-32 58-37 38 39-18 28-46 34-43Z"/>
        <path fill="#c9dbdf" d="m585 139-22 37-20 41-29 46 27-14 29-47 14-35Z"/>
        <path fill="#5b7988" d="m435 240-32 38-43 43-34 32 44-16 41-42 31-40Z"/>
        <path fill="#c4d6db" d="m664 144 15 52 33 56 25 39-14-47-29-46-14-32Z"/>
        {/* Glacier and moraine at the foot of the massif. */}
        <path fill="url(#bp-glacier)" d="M0 313 57 304 106 325 157 331 206 345 253 358 310 366 375 388 421 413 435 430H0Z"/>
        <path fill="#a2bcc5" d="M0 327 54 319 101 342 157 342 206 365 257 373 317 386 366 406 383 430H350L305 405 239 392 191 378 147 359 93 358 48 335 0 343Z"/>
        <path fill="none" stroke="#7c9fad" strokeWidth="2.1" opacity=".8" d="M12 348 51 344 83 357 M65 377 105 368 145 382 M163 397 205 385 238 396 M256 415 287 407 320 416"/>
        <path fill="#536f7d" d="M0 368 37 359 62 379 47 404 18 430H0Z M760 331 720 320 685 348 639 364 597 384 552 430H760Z"/>
        <path fill="#adbec3" d="M760 331 720 320 685 348 639 364 597 384 552 430 580 419 610 396 649 379 697 362 721 336 760 345Z"/>
        {/* Dashed route denotes usual terrain, not observed winter ascent. */}
        <path d={route} fill="none" stroke="#213c49" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"/>
        <path d={route} fill="none" stroke="#ffca7b" strokeWidth="4.5" strokeDasharray="8 7" strokeLinejoin="round" strokeLinecap="round"/>
        <g textAnchor="middle" dominantBaseline="central">
          {[[108,365],[234,275],[417,153],[520,98],[630,68]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><circle r="14" fill="#183847" stroke="#fff" strokeWidth="2.2"/><text y=".5" fontSize="17" fontWeight="700" fill="#fff">{i+1}</text></g>)}
        </g>
        <g fill="none" stroke="#e9f0ee" strokeWidth="1.6" strokeLinecap="round">
          <path d="M146 135V115"/><path d="M322 87V67"/><path d="M417 137V115"/><path d="M520 82V63"/><path d="M630 52V46"/>
          <path d="M115 379 140 393"/><path d="M234 291 257 310"/>
        </g>
        <g fill="#fff" stroke="#233e4a" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke" fontSize="20" fontWeight="700">
          <text x="146" y="107" textAnchor="middle" fontSize="17">North summit</text>
          <text x="322" y="60" textAnchor="middle" fontSize="17">Central summit</text>
          <text x="417" y="107" textAnchor="middle" fontSize="17">Col</text>
          <text x="520" y="55" textAnchor="middle" fontSize="17">Rocky foresummit</text>
          <text x="648" y="23" textAnchor="middle">Broad Peak</text>
          <text x="648" y="42" textAnchor="middle" fontSize="15" fontWeight="500">8,051 m</text>
          <text x="145" y="408" fontSize="18">Base camp</text>
          <text x="263" y="329" fontSize="18">West slopes</text>
          <text x="78" y="300" textAnchor="middle" fontSize="16">Glacier</text>
        </g>
      </svg>
      <div className="changabang-map-toolbar">
        <div className="changabang-map-legend kobusch-intended-legend"><span aria-hidden="true"/>Established route · not expedition progress</div>
      </div>
      <div className="expedition-geography-details">
        <div>
          <strong>The approach through the Baltoro</strong>
          <p>Skardu → Paiju → Urdukas → Goro II → Concordia → Broad Peak base camp. These are selected geographical waypoints, not confirmed arrivals for either expedition.</p>
        </div>
        <div>
          <strong>1–3 · Base camp to the col</strong>
          <p>The normal route gains the mountain&apos;s western slopes and reaches the saddle between the central and main summits.</p>
        </div>
        <div>
          <strong>4–5 · The summit ridge</strong>
          <p>The long upper ridge crosses the rocky foresummit before the true summit. Reaching the foresummit is not the same as summiting Broad Peak.</p>
        </div>
      </div>
      <figcaption className="route-caption">Original Himalayan Dispatch illustration, informed by the <em>Himalayan Journal</em>, <em>American Alpine Journal</em> and Central Karakoram National Park guidebook. Positions and relief are schematic; not a topographic or navigational map. No winter camp locations or GPS tracks are plotted. Expedition status is as of the article&apos;s 29 December 2026 reporting cutoff.</figcaption>
    </figure>
  );
}
