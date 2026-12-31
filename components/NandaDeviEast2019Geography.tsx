/** Geographical context only. No line attempts to reconstruct the 2019 climbing route. */
export function NandaDeviEast2019Geography() {
  return (
    <figure className="route-figure expedition-geography">
      <div className="route-heading">
        <span>2019 expedition geography</span>
        <h3>Nanda Devi East and Peak 6477</h3>
        <p>Principal objective and separate acclimatisation peak</p>
      </div>
      <svg className="changabang-map-art" viewBox="0 0 760 408" role="img" aria-labelledby="moran-2019-map-title moran-2019-map-desc">
        <title id="moran-2019-map-title">Schematic geographical overview of the Nanda Devi East expedition region</title>
        <desc id="moran-2019-map-desc">An original stylised landscape showing Nanda Devi’s main summit, Nanda Devi East as the expedition’s principal objective, Longstaff’s Col on its southeast ridge, and a separate unnamed Peak 6477 south of the col. Peak 6477 was Moran’s acclimatisation objective and the mountain where the avalanche occurred. The illustrated terrain and positions are schematic; no summit or approach route for the 2019 party and no exact accident location are plotted.</desc>
        <defs>
          <linearGradient id="me19-sky" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#243d4d"/><stop offset=".7" stopColor="#97b3bb"/><stop offset="1" stopColor="#d5e0db"/>
          </linearGradient>
          <linearGradient id="me19-snow" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#f1f4ee"/><stop offset=".55" stopColor="#c4d7d9"/><stop offset="1" stopColor="#7896a2"/>
          </linearGradient>
          <linearGradient id="me19-rock" x1="0" x2=".85" y1="0" y2="1">
            <stop stopColor="#a6bac1"/><stop offset=".55" stopColor="#647d89"/><stop offset="1" stopColor="#354f5b"/>
          </linearGradient>
          <linearGradient id="me19-glacier" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#e6f0ec"/><stop offset="1" stopColor="#93b0b8"/>
          </linearGradient>
          <linearGradient id="me19-valley" x1="0" x2=".9" y1="0" y2="1">
            <stop stopColor="#a2b9ad"/><stop offset=".65" stopColor="#6b8b7b"/><stop offset="1" stopColor="#365c55"/>
          </linearGradient>
        </defs>
        <rect width="760" height="408" fill="url(#me19-sky)"/>
        {/* Background ridges suggest the enclosing sanctuary, not measured terrain. */}
        <path fill="#8fa8b0" opacity=".7" d="M0 157 36 112 71 134 117 83 160 112 212 69 248 126 293 92 331 134 367 87 405 124 451 89 500 133 544 88 592 122 645 75 700 122 760 97V321H0Z"/>
        <path fill="#d0dfdf" d="M0 157 36 112 71 134 117 83 160 112 153 130 119 102 81 148 36 131 0 175Z M592 122 645 75 700 122 760 97V117L698 142 646 97 610 136Z"/>
        {/* Nanda Devi main summit and its eastward connecting ridge. */}
        <path fill="url(#me19-snow)" d="M188 80 212 104 226 125 258 139 281 165 306 172 332 182 362 159 389 141 416 172 442 189 459 228 444 263 393 291 333 309 244 317 155 301 89 280 45 242 78 207 105 163 144 131 159 107Z"/>
        <path fill="#dce7e4" d="M188 80 159 107 144 131 105 163 78 207 45 242 89 280 114 258 132 224 155 196 166 153 186 118Z"/>
        <path fill="url(#me19-rock)" d="M188 80 212 104 226 125 258 139 281 165 306 172 332 182 362 159 389 141 416 172 442 189 459 228 444 263 393 291 333 309 244 317 224 269 211 223 202 182 207 147Z"/>
        <path fill="#eef3ee" d="M188 80 212 104 226 125 258 139 281 165 306 172 332 182 362 159 389 141 398 153 372 176 342 196 325 191 299 182 275 176 253 156 223 145 207 119Z"/>
        <path fill="#a7bbc0" d="m182 119-22 46-15 41-31 52 21 17 22-41 24-39 12-44Z"/>
        <path fill="#f0f3ee" d="m149 149-33 38-19 38 25-29 20-26Z"/>
        <path fill="#587380" d="m228 153 16 40 16 54 26 45-35-20-21-54-9-41Z"/>
        <path fill="#bbcccf" d="m249 179 24 34 12 37 23 35-21-15-20-47Z"/>
        {/* Nanda Devi East, the actual principal objective. */}
        <path fill="url(#me19-snow)" d="M389 112 415 139 435 156 452 180 478 190 501 220 523 261 491 299 430 320 355 299 315 270 302 239 329 193 358 159Z"/>
        <path fill="#e6eeea" d="M389 112 358 159 329 193 302 239 315 270 338 250 355 223 363 187 383 145Z"/>
        <path fill="url(#me19-rock)" d="M389 112 415 139 435 156 452 180 478 190 501 220 523 261 491 299 430 320 408 269 393 231 400 192 393 156Z"/>
        <path fill="#eef3ee" d="M389 112 415 139 435 156 452 180 478 190 501 220 523 261 510 265 487 234 471 209 446 197 428 173 411 154Z"/>
        <path fill="#a9bfc3" d="m383 145-20 42-8 36-17 27 15 17 17-35 8-39Z"/>
        <path fill="#cbdada" d="m414 184 19 43 11 31 25 38-25-20-17-42-15-28Z"/>
        {/* Lower valley and glaciers. */}
        <path fill="url(#me19-valley)" d="M0 269 64 254 111 274 154 294 213 281 290 299 354 287 412 306 472 289 534 280 608 267 681 284 760 255V408H0Z"/>
        <path fill="url(#me19-glacier)" d="M247 217 270 237 289 265 312 284 335 306 374 319 391 339 374 368 312 384 270 408H69l78-39 39-41 36-50Z"/>
        <path fill="#9db8be" opacity=".75" d="m251 234 19 22 15 28 39 28 39 12 16 15-16 20-50 20-53 29h-33l46-33 44-22 19-15-31-15-31-19-18-35Z"/>
        <path fill="none" stroke="#7d9ca6" strokeWidth="2" opacity=".76" d="m224 292 20-10 24 11m-67 42 34-17 28 5 25-6m-117 52 39-17 32 4m37 26 25-11 39-12"/>
        {/* Longstaff’s Col is the saddle south of East; Peak 6477 is depicted separately to its south. */}
        <path fill="url(#me19-rock)" d="M478 190 501 220 523 261 541 258 551 270 579 290 605 304 625 341 588 376 505 374 460 350 427 319 444 285 464 254Z"/>
        <path fill="#e1ebe8" d="M478 190 501 220 523 261 541 258 551 270 579 290 605 304 625 341 615 349 589 316 566 308 544 286 526 280 508 266 491 233Z"/>
        <path fill="#dbe4e1" d="m478 190-14 64-20 31-17 34 19 15 12-29 24-42 9-30Z"/>
        {/* The separate unnamed peak: symbolic shape and position, not a photograph or terrain model. */}
        <g transform="translate(55 14)">
        <path fill="url(#me19-snow)" d="M550 251 573 273 595 287 615 313 650 335 681 364 667 408H459l-26-26 20-30 26-28 18-21 29-26Z"/>
        <path fill="url(#me19-rock)" d="M550 251 573 273 595 287 615 313 650 335 681 364 667 408H553l-10-49 8-40 8-35Z"/>
        <path fill="#f1f4ef" d="M550 251 573 273 595 287 615 313 650 335 681 364 669 370 636 346 605 325 585 301 568 289Z"/>
        <path fill="#b0c4c6" d="m532 274-26 33-25 20-24 35 27-15 27-33 23-22Z"/>
        <path fill="#c8d9d7" d="m550 278 17 34 13 29 23 31-22-14-24-39-10-23Z"/>
        </g>
        {/* Lower framing slopes. */}
        <path fill="#5e7e76" d="M0 302 45 293 77 310 114 319 142 342 107 365 78 393 67 408H0Z M760 309 711 291 685 316 661 319 637 345 610 363 590 383 574 408H760Z"/>
        <path fill="#aabfb7" d="m0 302 45-9 32 17 37 9 28 23-25-10-43-7-30-16-44 9Z M760 309 711 291 685 316 661 319 637 345 610 363 590 383 574 408l31-19 17-17 27-16 25-26 21-3 19-21 46 19Z"/>
        <path fill="#365c55" d="M0 380 42 354 81 370 104 389 140 408H0Z M760 365 732 348 690 365 671 382 642 408H760Z"/>
        {/* Neutral feature markers and direct labels: no route or accident point. */}
        <g fill="#f2f3ee" stroke="#1c3946" strokeWidth="2">
          <circle cx="188" cy="80" r="5.5"/><circle cx="389" cy="112" r="5.5"/>
          <circle cx="523" cy="261" r="5.5"/><circle cx="605" cy="265" r="5.5"/>
        </g>
        <g fill="none" stroke="#e9efeb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M183 75 157 58 153 43"/><path d="M389 107V82"/>
          <path d="M519 257 487 239 454 239"/><path d="M609 261 635 221 635 211"/>
        </g>
        <g fill="#fff" stroke="#213c4b" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke" fontSize="20" fontWeight="700">
          <text x="119" y="27" textAnchor="middle">Nanda Devi</text>
          <text x="119" y="45" textAnchor="middle" fontSize="15" fontWeight="500">7,816 m</text>
          <text x="389" y="49" textAnchor="middle">Nanda Devi East</text>
          <text x="389" y="69" textAnchor="middle" fontSize="15" fontWeight="500">7,434 m • main objective</text>
          <text x="451" y="233" textAnchor="end" fontSize="17">Longstaff’s Col</text>
          <text x="635" y="185" textAnchor="middle">Peak 6477</text>
          <text x="635" y="204" textAnchor="middle" fontSize="15" fontWeight="500">6,477 m • separate peak</text>
        </g>
        <text x="437" y="168" fontSize="15" fontWeight="700" fill="#284651" stroke="#e4eeeb" strokeWidth="3.5" paintOrder="stroke" strokeLinejoin="round" transform="rotate(39 437 168)">Southeast ridge</text>
      </svg>
      <div className="expedition-geography-details">
        <div>
          <strong>Eastern approach</strong>
          <p>Munsiyari → Gori Ganga (Johar) valley → Martoli → Lawan valley. This is the geographical approach described in Moran’s earlier expedition account.</p>
        </div>
        <div>
          <strong>Nanda Devi East</strong>
          <p>The 2019 expedition’s principal 7,434-metre objective. Mark Thomas’s party worked on the historical southeast ridge above Longstaff’s Col.</p>
        </div>
        <div>
          <strong>Peak 6477</strong>
          <p>The separate unnamed mountain south of Longstaff’s Col, where Moran’s eight-person group attempted an acclimatisation climb.</p>
        </div>
      </div>
      <figcaption className="route-caption">Original Himalayan Dispatch geographical illustration, based on the 2020 <em>Alpine Journal</em> season report and Martin Moran’s description of the eastern approach in the <em>Himalayan Journal</em>. Positions and relief are illustrative; this is not a topographic or navigational map. No exact climbing route or avalanche location is plotted.</figcaption>
    </figure>
  );
}
