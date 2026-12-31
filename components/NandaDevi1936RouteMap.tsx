import { AnimatedExpeditionMap } from "./AnimatedExpeditionMap";

// Based on the seven historical stages, not on precise camp coordinates.
// The southern ridge is exaggerated to distinguish its ledges and snow shoulder.
const route = "M 197 425 L 217 404 229 392 241 371 260 348 276 345 290 327 311 315 329 299 341 281 351 276 365 255 379 247 391 223 388 207 374 186 366 168 356 155 346 135 330 118 332 105 313 85 300 61";
const stops = [
  { x: 197, y: 425 }, // Advanced base
  { x: 260, y: 348 }, // Camp I
  { x: 329, y: 299 }, // Camp II, Gîte
  { x: 365, y: 255 }, // Camp III
  { x: 388, y: 207 }, // Camp IV
  { x: 346, y: 135 }, // Final bivouac
  { x: 300, y: 61 }, // Main summit
] as const;

export function NandaDevi1936RouteMap() {
  return (
    <AnimatedExpeditionMap id="nanda-devi-1936" title="Illustrated Nanda Devi 1936 first-ascent route" description="Stylised perspective of the main Nanda Devi summit and its eastern neighbour within the enclosing sanctuary ridges. A contextual arrow indicates the earlier approach via the Rishi Ganga gorge; the numbered climbing line begins at advanced base camp and continues across Camps I, II, III, IV and the final bivouac to the main summit, reached by Tilman and Odell on 29 August 1936. This is an illustrative sequence, not a surveyed route or exact camp locations." legend="1936 ascent route" route={route} points={stops}
      labels={
        <>
          <g fill="#fff" fontSize="22" fontWeight="700" paintOrder="stroke" stroke="#293e4c" strokeWidth="4" strokeLinejoin="round">
            <text x="233" y="27" textAnchor="middle">Nanda Devi</text>
            <text x="233" y="47" textAnchor="middle" fontSize="15" fontWeight="500">7,816 m</text>
            <text x="604" y="83" textAnchor="middle" fontSize="20">Nanda Devi East</text>
          </g>
          <g fontSize="17" fontWeight="700" fill="#25424e" paintOrder="stroke" stroke="#e2eae7" strokeWidth="3.5" strokeLinejoin="round">
            <text x="439" y="207" transform="rotate(-18 439 207)">Southern ridge</text>
            <text x="404" y="278" fontSize="16">Snow shoulder</text>
            <text x="109" y="335" transform="rotate(-12 109 335)">South Glacier</text>
            <text x="422" y="434" textAnchor="middle">Inner Sanctuary</text>
          </g>
          <g fill="#f7eee0" fontSize="15" fontWeight="600" paintOrder="stroke" stroke="#304b4e" strokeWidth="3.8" strokeLinejoin="round">
            <text x="17" y="397">Approach via</text>
            <text x="17" y="414">Rishi Ganga gorge</text>
          </g>
          <path d="M37 432 Q82 454 125 438 L162 429" fill="none" stroke="#f4e9cf" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round"/>
          <path d="M153 423 165 429 155 437" fill="none" stroke="#f4e9cf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </>
      }>
      <defs>
        <linearGradient id="nd-sky" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#233947"/><stop offset=".6" stopColor="#8faeae"/><stop offset="1" stopColor="#dce3d6"/>
        </linearGradient>
        <linearGradient id="nd-snow" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#f0f4ed"/><stop offset=".55" stopColor="#c6d6d6"/><stop offset="1" stopColor="#849eaa"/>
        </linearGradient>
        <linearGradient id="nd-rock" x1="0" x2=".9" y1="0" y2="1">
          <stop stopColor="#a7bac0"/><stop offset=".5" stopColor="#637c87"/><stop offset="1" stopColor="#3c535c"/>
        </linearGradient>
        <linearGradient id="nd-valley" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#b4c7c6"/><stop offset=".6" stopColor="#7f9a94"/><stop offset="1" stopColor="#4e7268"/>
        </linearGradient>
        <linearGradient id="nd-glacier" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#e8f0e9"/><stop offset=".6" stopColor="#c3d6d7"/><stop offset="1" stopColor="#8fafb3"/>
        </linearGradient>
        <linearGradient id="nd-front" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#819391"/><stop offset=".52" stopColor="#506e68"/><stop offset="1" stopColor="#243e42"/>
        </linearGradient>
      </defs>
      <rect width="760" height="490" fill="url(#nd-sky)"/>
      {/* Enclosing sanctuary ridges. The perspective is deliberately symbolic. */}
      <path fill="#9eb5b5" opacity=".8" d="M0 193 43 155 64 165 118 101 147 130 195 89 230 139 266 111 321 139 369 105 410 153 448 100 492 127 534 102 581 157 616 130 667 83 703 125 760 106V365H0Z"/>
      <path fill="#d5e0de" d="m0 193 43-38 21 10 54-64 29 29 48-41 35 50-34-28-43 36-35-22-50 61-28-8-40 35z m616-63 51-47 36 42 57-19v18l-56 20-38-39-40 42Z"/>
      {/* Eastern peak and connecting ridge, clearly separate from the foreground climbing line. */}
      <path fill="url(#nd-rock)" d="M300 61 355 91 394 128 431 145 474 181 510 190 540 164 568 135 592 112 616 144 637 168 666 209 692 246 724 291 760 320V397L667 411 566 398 458 372 357 350 269 261Z"/>
      <path fill="url(#nd-snow)" d="M300 61 355 91 394 128 431 145 474 181 510 190 540 164 568 135 592 112 608 132 587 152 571 176 552 207 521 233 486 223 455 204 426 192 388 160 350 144 319 102Z"/>
      <path fill="#698591" d="m592 112 24 32 21 24 29 41 26 37 32 45 36 29v39l-68-31-50-63-24-50-17-32Z"/>
      <path fill="#edf3ed" d="m592 112 5 46 21 47 18 22 19 46 22 19-25-52-24-37-14-50Z"/>
      <path fill="#bdcdd0" d="m560 172-19 34-22 34 24 30 18-32 2-39Z m601 224 17 40 25 38-26-18-24-53Z"/>
      {/* Main peak: south ridge, alternating hard rock buttresses and snow. */}
      <path fill="url(#nd-snow)" d="M300 61 326 90 332 105 350 129 366 152 387 180 414 212 439 247 454 286 439 331 387 365 337 388 282 386 223 375 170 344 123 299 98 260 135 217 166 174 196 149 220 114 254 90Z"/>
      <path fill="#dce8e5" d="M300 61 254 90 220 114 196 149 166 174 135 217 98 260 123 299 145 293 174 261 188 223 221 190 235 147 267 108Z"/>
      <path fill="url(#nd-rock)" d="M300 61 326 90 332 105 350 129 366 152 387 180 414 212 439 247 454 286 439 331 387 365 337 388 317 347 292 319 269 268 280 224 271 182 287 131Z"/>
      <path fill="#eef4ef" d="M300 61 326 90 332 105 350 129 366 152 387 180 414 212 439 247 454 286 444 294 419 263 394 233 368 204 350 170 334 151 313 124 303 94Z"/>
      <path fill="#a2b5ba" d="m268 109-34 43-13 38-33 33-14 38 17 22 18-42 32-38 16-39Z"/>
      <path fill="#f1f3ed" d="m227 131-25 36-27 31-15 39 22-22 29-34 16-31Z"/>
      <path fill="#728c97" d="m274 181-17 40-9 46-27 49 32-18 25-52 7-43Z"/>
      <path fill="#c0d0d0" d="m307 159 10 53 22 44 21 39-33-23-20-44-9-46Z"/>
      <path fill="#4b6470" d="m361 171 17 34 16 33 30 40-15-43-24-42Z"/>
      {/* Lower basin and moraine. */}
      <path fill="url(#nd-valley)" d="M0 314 67 285 135 299 174 329 225 339 277 334 335 350 392 342 474 320 553 311 623 325 697 310 760 320V490H0Z"/>
      <path fill="#648779" d="M0 366 59 342 120 359 183 380 249 402 312 390 381 379 460 373 529 351 613 359 675 343 760 350V490H0Z"/>
      <path fill="url(#nd-glacier)" d="M154 274 190 294 220 310 248 333 260 348 235 380 214 404 190 437 128 467 77 479 32 490H0V461L56 415 105 360Z"/>
      <path fill="#91aeb4" opacity=".78" d="m158 291 38 22 27 23 22 18-23 29-31 23-13 26-46 25-48 13-28 20H19l37-33 55-27 44-39 35-33-26-22Z"/>
      <path fill="none" stroke="#7b9ba3" strokeWidth="2" opacity=".8" d="m135 351 28-10 24 14m-74 23 35-8 22 8m-65 35 32-11 25 4m-84 37 30-13 36-8m-80 37 38-9"/>
      <path fill="url(#nd-glacier)" d="M477 260 506 282 549 300 571 326 557 349 514 358 462 379 409 396 386 420 340 438 317 475 287 490H236l37-51 52-26 32-26 46-19 42-35Z"/>
      <path fill="#9cb8bc" opacity=".7" d="m510 292 29 24 15 12-21 19-50 17-42 18-41 19-27 21-33 11-28 42-14 15h25l28-40 41-19 28-20 44-16 42-16 49-13 28-34Z"/>
      {/* The southern ridge in the foreground; its climb is distinct from the eastward connecting ridge. */}
      <path fill="url(#nd-rock)" d="M300 61 313 85 332 105 330 118 346 135 356 155 366 168 374 186 388 207 391 223 379 247 365 255 351 276 341 281 329 299 311 315 290 327 276 345 260 348 241 371 229 392 217 404 197 425 181 440 170 425 188 391 204 372 214 346 238 321 256 300 279 280 296 256 320 239 324 210 315 180 309 152 291 124 286 99Z"/>
      <path fill="#c6d5d5" d="m300 61 13 24 19 20-2 13 16 17 10 20 10 13 8 18 14 21 3 16-12 24-14 8-14 21-10 5-12 18-18 16-21 12-14 18-16 3-19 23-12 21-12 12-20 21-16 15 13-30 18-22 11-25 24-24 15-7 17-21 22-13 14-19 24-14 6-23-10-23-10-18-9-23-8-13-16-22-9-16-18-24Z"/>
      {/* Exposed sections and the snowy shoulder of the southern ridge. */}
      <path fill="#4a626b" d="m329 173 17 25 18 26-7 24-23 11 4-28-7-25Z m275 292 15-17 22-10 11-14-7 26-27 27-17 23-10-5Z"/>
      <path fill="#eef3ef" d="m388 207 3 16-12 24-14 8-14 21-10 5-12 18-8-10 15-22 17-11 9-13 9-20 9-12Z"/>
      <path fill="#80959c" d="m228 357 13-14 19-21 17-16-13 18-9 22-22 21-10 27-21 25 10-31Z"/>
      {/* Low enclosing ridges and gorge mouth suggest the setting, not a mapped approach. */}
      <path fill="url(#nd-front)" d="M0 331 38 307 62 322 86 339 119 348 107 371 79 384 45 405 30 431 10 442 0 447Z M760 311 719 298 684 323 658 326 625 353 590 358 562 395 524 409 483 450 457 490H760Z"/>
      <path fill="#b9c9c4" d="M0 331 38 307 62 322 86 339 119 348l-22 4-38-18-21-12-38 22Z M760 311 719 298 684 323 658 326 625 353 590 358 562 395 524 409 483 450l35-24 58-21 25-32 34-5 31-27 25-6 30-23 39 10Z"/>
      <path fill="#304d49" d="M0 451 36 442 61 463 99 465 125 456 158 477 182 490H0Z M760 382 722 365 695 388 672 391 648 430 609 451 585 490H760Z"/>
      <path fill="#5d8278" d="m36 442 27 14 36 9 26-9 33 21-27-9-32 11-49-11Z"/>
      <g fill="#e5b271" stroke="#4d625a" strokeWidth="1.4">
        <path d="M168 439 177 424 188 439Z"/><path d="M184 453 192 441 202 453Z"/>
      </g>
    </AnimatedExpeditionMap>
  );
}
