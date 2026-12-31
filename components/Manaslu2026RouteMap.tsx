/** Original schematic of the standard northeast route using historical camp reference elevations. */
export function Manaslu2026RouteMap() {
  const route = "M109 388 140 368 174 340 202 314 244 293 262 276 278 255 308 238 331 224 365 213 389 195 410 174 434 145 457 125 482 109 512 96 539 87 560 94 590 80 622 62";
  const points = [[109,388],[202,314],[278,255],[365,213],[457,125],[622,62]] as const;
  return (
    <div className="changabang-map">
      <svg className="changabang-map-art" viewBox="0 0 760 440" role="img" aria-labelledby="manaslu-2026-map-title manaslu-2026-map-desc">
        <title id="manaslu-2026-map-title">Manaslu’s normal northeast route and camp sequence</title>
        <desc id="manaslu-2026-map-desc">Schematic side profile of the standard northeast route. Six numbered stages show Base Camp, about 4800 metres, Camp I at about 5600 metres, Camp II at about 6400 metres, Camp III at about 6800 metres, Camp IV at about 7500 metres, and the true summit of 8163 metres. The high foresummit, recorded at 8156 metres, is a separate point on the summit ridge. Camp values are taken from a documented 2022 expedition as reference, not surveyed positions in 2026. No accident site or team track is plotted.</desc>
        <defs>
          <linearGradient id="mn-sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#233f54"/><stop offset=".72" stopColor="#8cabbc"/><stop offset="1" stopColor="#d8e3e1"/></linearGradient>
          <linearGradient id="mn-rock" x1="0" x2=".8" y1="0" y2="1"><stop stopColor="#b5c8cf"/><stop offset=".55" stopColor="#668697"/><stop offset="1" stopColor="#304e60"/></linearGradient>
          <linearGradient id="mn-snow" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f4f6f2"/><stop offset=".52" stopColor="#d7e5e8"/><stop offset="1" stopColor="#93b2c0"/></linearGradient>
          <linearGradient id="mn-ice" x1="0" x2=".35" y1="0" y2="1"><stop stopColor="#e9f2f1"/><stop offset=".58" stopColor="#bed6dd"/><stop offset="1" stopColor="#84a9ba"/></linearGradient>
        </defs>
        <rect width="760" height="440" fill="url(#mn-sky)"/>
        {/* Distant ridges are stylised, not drawn from a surveyed model. */}
        <path fill="#92adbb" d="M0 168 41 115 79 145 124 88 169 133 219 103 265 149 312 95 363 133 406 86 451 124 501 98 546 140 591 98 635 131 681 87 720 120 760 95V352H0Z"/>
        <path fill="#d2e1e3" d="M0 168 41 115 79 145 124 88 169 133 158 150 124 109 80 164 41 135 0 192Z M635 131 681 87 720 120 760 95V116L721 142 682 109 647 148Z"/>
        {/* The main mountain and long upper ridge are intentionally exaggerated. */}
        <path fill="url(#mn-rock)" d="M105 366 139 324 172 294 202 271 239 261 271 239 307 215 332 200 365 184 398 170 425 148 457 125 482 109 512 96 539 87 560 94 590 80 622 62 649 97 670 118 692 164 727 192 760 245V416H222L148 393Z"/>
        <path fill="url(#mn-snow)" d="M105 366 139 324 172 294 202 271 239 261 271 239 307 215 332 200 365 184 398 170 425 148 457 125 482 109 512 96 539 87 560 94 590 80 622 62 605 104 574 132 538 169 499 185 455 223 426 265 385 291 320 316 265 340 207 376 148 393Z"/>
        <path fill="#edf3f0" d="M139 324 172 294 202 271 239 261 271 239 307 215 332 200 365 184 398 170 425 148 457 125 482 109 512 96 539 87 560 94 590 80 622 62 605 89 589 102 562 112 539 105 519 119 489 130 463 149 437 163 406 191 375 205 341 218 316 236 281 257 244 280 208 289 183 314 157 334Z"/>
        <path fill="#7c98a6" d="M248 278 282 260 309 245 338 225 367 208 378 229 350 259 321 276 275 296Z"/>
        <path fill="#a5c2cc" d="M367 184 398 170 425 148 446 133 430 172 408 209 386 229 367 208Z"/>
        <path fill="#eef4ef" d="M366 197 400 181 424 158 446 143 434 169 412 198 388 211Z"/>
        <path fill="#668797" d="m474 153-26 35-23 51-33 32 34-16 26-37 29-46Z"/>
        <path fill="#dcebee" d="m488 145-11 39-20 33-17 42 24-15 19-39 15-42Z"/>
        <path fill="#536e80" d="M622 62 649 97 670 118 692 164 727 192 760 245V416L672 353 631 297 609 248 615 179 605 104Z"/>
        <path fill="#e6efef" d="m622 62 27 35 21 21 22 46 35 28 33 53v22l-44-55-35-28-23-43-26-25Z"/>
        <path fill="#7995a3" d="m590 119-25 37-25 45-31 46-43 35 36-14 49-53 25-41 20-35Z"/>
        <path fill="#b8d0d8" d="m642 152 13 51 24 38 34 46-16-42-34-49-10-28Z"/>
        {/* A snow basin below the upper face, with glacier and moraine below. */}
        <path fill="url(#mn-ice)" d="M0 309 47 290 83 269 119 264 155 282 180 298 202 314 237 311 275 331 315 335 362 356 389 380 425 440H0Z"/>
        <path fill="#a6c5ce" d="M0 337 44 315 82 290 121 285 151 306 179 329 202 341 233 334 270 352 316 356 357 379 381 413 397 440H351L333 411 306 382 260 376 226 355 191 359 158 346 127 320 91 317 46 343 0 366Z"/>
        <path fill="none" stroke="#7197a8" strokeWidth="2.3" opacity=".76" d="M58 321 83 307 112 309 M132 340 154 331 179 345 M186 365 216 354 240 368 M260 381 286 376 311 388 M308 417 339 405 362 420"/>
        <g stroke="#82a4b2" strokeWidth="1.1" strokeLinejoin="round">
          {[[144,343],[167,331],[184,345],[205,348],[217,331],[239,312],[249,335]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><path fill="#d9ebed" d="M-7 7 -3-8 5-13 11 4 7 11Z"/><path fill="#8fb3c3" d="M5-13 11 4 7 11 2 5Z"/></g>)}
        </g>
        <path fill="#5a737c" d="M0 365 43 350 70 372 53 401 19 440H0Z M760 305 719 293 678 317 640 337 606 363 566 384 515 440H760Z"/>
        <path fill="#b4c7cb" d="M760 305 719 293 678 317 640 337 606 363 566 384 515 440 546 424 579 396 617 375 655 349 688 331 719 309 760 321Z"/>
        {/* Amber dashes denote the established route, not a recorded ascent. */}
        <path d={route} fill="none" stroke="#213b49" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"/>
        <path d={route} fill="none" stroke="#ffca79" strokeWidth="4.5" strokeDasharray="8 7" strokeLinejoin="round" strokeLinecap="round"/>
        <g textAnchor="middle" dominantBaseline="central">
          {points.map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><circle r="14" fill="#1b3b48" stroke="#fff" strokeWidth="2.2"/><text y=".5" fontSize="17" fontWeight="700" fill="#fff">{i+1}</text></g>)}
        </g>
        {/* High foresummit is distinct from the true summit; spacing is exaggerated. */}
        <circle cx="539" cy="87" r="5" fill="#f2f3ec" stroke="#28414c" strokeWidth="2"/>
        <g fill="none" stroke="#eef3ef" strokeWidth="1.7" strokeLinecap="round">
          <path d="M109 403 124 415"/><path d="M202 299 190 280 164 280"/><path d="M278 270 296 289 321 289"/>
          <path d="M365 198 350 176 322 176"/><path d="M457 140 474 158 493 158"/><path d="M539 78 524 58 503 58"/><path d="M622 47V42"/>
        </g>
        <g fill="#fff" stroke="#253e4b" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke" fontSize="18" fontWeight="700">
          <text x="128" y="427">Base Camp</text>
          <text x="160" y="270" textAnchor="end">Camp I</text>
          <text x="326" y="305">Camp II</text>
          <text x="318" y="166" textAnchor="end">Camp III</text>
          <text x="498" y="170">Camp IV</text>
          <text x="498" y="48" textAnchor="end" fontSize="17">High foresummit</text>
          <text x="498" y="66" textAnchor="end" fontSize="15" fontWeight="500">8,156 m</text>
          <text x="622" y="21" textAnchor="middle" fontSize="20">True summit</text>
          <text x="622" y="39" textAnchor="middle" fontSize="15" fontWeight="500">8,163 m</text>
          <text x="74" y="347" textAnchor="middle" fontSize="16">Glacier</text>
        </g>
      </svg>
      <div className="changabang-map-toolbar">
        <div className="changabang-map-legend kobusch-intended-legend"><span aria-hidden="true"/>Standard route · historical reference</div>
      </div>
      <p className="changabang-map-note">Original Himalayan Dispatch illustration. Relief, distances and summit ridge spacing are schematic; not a topographic or navigational map. Numbered stages use historical camp reference elevations, not exact 2026 camp positions. No accident location or team track is plotted.</p>
    </div>
  );
}
