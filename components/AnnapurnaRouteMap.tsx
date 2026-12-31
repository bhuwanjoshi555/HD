import { AnimatedExpeditionMap } from "./AnimatedExpeditionMap";

// Historical sequence from Herzog's 1951 report; terrain and spacing are illustrative.
const route = "M 76 426 L 109 416 139 403 174 393 208 392 238 377 259 367 286 354 307 339 325 342 345 323 365 304 378 286 369 272 398 249 389 235 366 219 357 199 369 181 387 167 397 150 419 132 437 115 451 103 466 88 481 62";
const stops = [
  { x: 76, y: 426 }, // Base camp
  { x: 174, y: 393 }, // Camp I
  { x: 286, y: 354 }, // Camp II
  { x: 365, y: 304 }, // Camp III
  { x: 398, y: 249 }, // Camp IV
  { x: 357, y: 199 }, // Camp IV bis
  { x: 419, y: 132 }, // Camp V
  { x: 481, y: 62 }, // Summit
] as const;

export function AnnapurnaRouteMap() {
  return (
    <AnimatedExpeditionMap id="annapurna-1950" title="Illustrated Annapurna I 1950 first-ascent route" description="Original schematic panorama of the north face of Annapurna I, with a broad glacial approach, broken ice terraces, the curved Sickle glacier and the upper slopes. Eight numbered stages show Base Camp, Camps I to IV, the relocated Camp IV bis, Camp V and the summit reached by Herzog and Lachenal on 3 June 1950. Positions, relief and distances are illustrative, not surveyed." legend="1950 ascent route" route={route} points={stops}
      labels={
        <>
          <g fill="#fff" fontSize="23" fontWeight="700" paintOrder="stroke" stroke="#243e50" strokeWidth="4" strokeLinejoin="round">
            <text x="478" y="24" textAnchor="middle">Annapurna I</text>
            <text x="478" y="44" textAnchor="middle" fontSize="16" fontWeight="500">8,091 m</text>
          </g>
          <g fontSize="17" fontWeight="700" fill="#25424e" paintOrder="stroke" stroke="#e1edef" strokeWidth="3.5" strokeLinejoin="round">
            <text x="41" y="466">Base Camp</text>
            <text x="146" y="365" transform="rotate(-8 146 365)">North glacier</text>
            <text x="235" y="271" transform="rotate(-10 235 271)">Ice terraces</text>
            <text x="259" y="179">The Sickle</text>
            <text x="555" y="223" fill="#f0f5f0" stroke="#4a6572">North face</text>
          </g>
        </>
      }>
      <defs>
        <linearGradient id="ap-sky" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#203c51"/><stop offset=".62" stopColor="#91b4c5"/><stop offset="1" stopColor="#d3e5e7"/>
        </linearGradient>
        <linearGradient id="ap-snow" x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#f1f5f1"/><stop offset=".52" stopColor="#c8dce0"/><stop offset="1" stopColor="#7898a5"/>
        </linearGradient>
        <linearGradient id="ap-shadow" x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#a7c0cb"/><stop offset=".5" stopColor="#667f8c"/><stop offset="1" stopColor="#354f60"/>
        </linearGradient>
        <linearGradient id="ap-glacier" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#e8f2f1"/><stop offset=".6" stopColor="#bfd7de"/><stop offset="1" stopColor="#8daeb9"/>
        </linearGradient>
        <linearGradient id="ap-front" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#8b9da0"/><stop offset=".5" stopColor="#546f79"/><stop offset="1" stopColor="#284651"/>
        </linearGradient>
      </defs>
      <rect width="760" height="490" fill="url(#ap-sky)"/>
      {/* Far ridges behind the broad Annapurna massif. */}
      <path fill="#8caab7" opacity=".68" d="M0 172 41 116 74 141 123 102 169 144 212 98 246 149 293 87 340 152 381 111 427 143 485 83 523 132 574 102 620 141 675 91 719 133 760 112V389H0Z"/>
      <path fill="#d3e5e5" opacity=".85" d="M0 172 41 116 74 141 123 102 169 144 160 161 124 125 102 147 71 157 40 137 13 186Z M620 141 675 91 719 133 760 112V135L720 151 674 110 645 144Z"/>
      {/* Annapurna's wide north wall, a plateau-like crest, sweeping ridges and steep buttresses. */}
      <path fill="url(#ap-snow)" d="M0 239 47 206 96 209 133 178 181 162 220 133 258 130 286 108 321 94 344 104 371 88 405 85 429 69 455 67 481 62 512 72 537 99 568 106 596 125 620 121 650 153 682 163 719 208 760 230V397L695 403 617 400 548 413 436 419 334 414 248 409 138 398 56 380 0 346Z"/>
      <path fill="#f0f5ef" d="M0 239 47 206 96 209 133 178 181 162 220 133 258 130 286 108 321 94 344 104 371 88 405 85 429 69 455 67 481 62 512 72 537 99 568 106 596 125 620 121 650 153 682 163 719 208 760 230v18l-44-18-42-41-31-9-29-30-20 4-37-24-27-5-29-31-24-8-26 6-29-5-24 12-40 8-28 17-23-9-33 17-23 27-40-7-35 25-58 17-32 37Z"/>
      <path fill="url(#ap-shadow)" d="M321 94 344 104 371 88 363 122 343 141 338 177 309 207 285 228 275 269 249 312 222 307 248 259 257 204 271 176 299 144Z"/>
      <path fill="#e1ebea" d="m321 94-22 50-28 32-14 28-9 55-26 48 5-49 14-56 15-39 27-32Z"/>
      <path fill="url(#ap-shadow)" d="M481 62 512 72 537 99 568 106 596 125 620 121 650 153 682 163 719 208 760 230v129l-83-12-39-48-29-39-31-59-37-29-22-39-36-40Z"/>
      <path fill="#e6eeee" d="m481 62 26 23 30 44 28 27 25 48 19 13 28 57 21 34-35-25-29-52-25-26-25-51-33-39Z"/>
      <path fill="#829da8" d="m444 91 20 29-14 41-19 33-8 28 11 31-14 45-35 29 14-54-6-38 4-26 29-59Z"/>
      <path fill="#f6f7f1" opacity=".9" d="m429 70-24 15-34 3-8 34-20 19-5 36-29 30 39-19 18-38 28-28 14-21Z"/>
      <path fill="#e5eeee" d="m488 102-13 53-15 28 12 42 24 25 27 53-24-24-39-48-9-43 11-39Z"/>
      <path fill="#556f7c" d="m527 142 15 39 31 44 23 55 25 61-36-24-29-52-6-33-25-43Z"/>
      <path fill="#a9c3cb" d="m632 169 33 36 26 36 20 46-30-28-24-31-21-24Z"/>
      <path fill="#6e8b96" d="m164 180 22 24-7 46-21 36-19 36-21-33 21-33 15-42Z"/>
      <path fill="#b7cbd1" d="m220 147 7 29-21 42-9 44-16 36 21-15 19-55 15-31Z"/>
      {/* A distinct crescent-shaped glacier, rising from the upper ice terraces. */}
      <path fill="#648997" opacity=".78" d="M399 269 C350 253 322 223 325 192 C328 162 353 144 381 123 C393 114 411 103 426 90 C414 119 397 141 382 159 C364 181 358 194 371 209 C386 226 414 233 430 241Z"/>
      <path fill="url(#ap-glacier)" d="M401 257 C361 247 337 222 338 194 C340 166 365 148 386 132 L414 111 C398 135 382 150 369 170 C356 195 370 212 391 221 L422 238Z"/>
      <path fill="none" stroke="#719ead" strokeWidth="2.4" d="M343 201Q349 223 377 235M352 178Q365 155 391 138M370 211 383 206M380 223 391 216M395 239 407 231"/>
      {/* Rock ribs and broken ice on the lower north face. */}
      <path fill="#7895a1" d="m241 299 28-16 31 3 20-22 34 8 28-17 33 3 22 23-23 37-46 12-41 24-57-12-63 13-42-10Z"/>
      <path fill="url(#ap-glacier)" d="M148 321 204 304 241 312 268 297 302 303 320 285 354 290 378 274 401 282 414 308 382 327 372 348 319 364 249 365 198 380 134 386 79 413 33 453 0 468V400Z"/>
      <path fill="#e9f5f4" d="m148 321 56-17 37 8 27-15 34 6 18-18 34 5 24-16 23 8 13 26-22-7-17 7-26-6-25 13-25-3-23 16-30-8-40 12-34-4Z"/>
      <path fill="none" stroke="#658c9e" strokeWidth="2.1" strokeLinecap="round" opacity=".8" d="m188 339 35-7 23 6 32-9m-64 25 21-5 30 4 43-13m-6-23 28 5 22-9m-9 35 28-9 16-11m-223 38 24-8 22 4m-78 21 31-11m142-72 23-14"/>
      {/* Ice cliffs: an irregular broken band across the middle of the face. */}
      <g stroke="#7194a3" strokeWidth="1.1" strokeLinejoin="round" opacity=".96">
        {[
          [246,298],[261,307],[281,293],[300,302],[318,280],[335,290],[352,277],[369,265],
          [215,318],[237,326],[270,328],[312,319],[342,315],[380,315],[399,289],
        ].map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}><path fill="#d7e9eb" d={i%2===0?"M-8 6 -4-9 5-14 11 0 7 11Z":"M-9 5 -7-11 4-15 9-5 6 10Z"}/><path fill="#8cabb7" d={i%2===0?"M5-14 11 0 7 11 2 3Z":"M4-15 9-5 6 10 0 2Z"}/></g>)}
      </g>
      {/* Broad glacial approach, bounded by the dark moraines in the foreground. */}
      <path fill="url(#ap-glacier)" d="M0 414 60 384 103 371 134 386 198 380 249 365 319 364 372 348 416 354 393 390 343 409 278 428 225 451 194 490H0Z"/>
      <path fill="#94b6c0" opacity=".57" d="m68 404 77-13 71 3 65-18 49-6 37-13 43 2-37 20-55 10-71 25-54 12-44 30-22 34H68l33-44 62-32 30-15-60-1Z"/>
      <path fill="none" stroke="#6d95a3" opacity=".7" strokeWidth="2" strokeLinecap="round" d="m74 412 38-12 35 4 41-10m-7 33 42-24 52-13 63-16m-31 41-42 14-37 21m-132-9 24-9 40-4m-112 25 38-18"/>
      <path fill="url(#ap-front)" d="M0 357 42 338 79 359 112 356 145 379 116 396 85 415 59 448 40 490H0Z M760 299 718 293 690 318 648 314 617 343 578 350 552 379 501 398 459 430 419 490H760Z"/>
      <path fill="#c9dcde" d="M0 357 42 338 79 359 112 356 145 379l-29 2-18-13-24 7-33-21-41 23Z M760 299 718 293 690 318 648 314 617 343 578 350 552 379 501 398 459 430l38-17 62-18 26-28 40-8 29-28 39 7 26-27 41 5Z"/>
      <path fill="#4d6872" d="m718 293 19 42 23 10v91l-35-78-25-19Z m-100 50-11 50-39 44 27-13 47-69Z"/>
      <g fill="#e8b468" stroke="#59645d" strokeWidth="1.4">
        <path d="M48 447 58 432 69 447Z"/><path d="M64 455 72 444 82 455Z"/>
        <path d="M153 410 161 398 171 410Z"/>
      </g>
    </AnimatedExpeditionMap>
  );
}
