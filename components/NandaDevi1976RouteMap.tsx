import { AnimatedExpeditionMap } from "./AnimatedExpeditionMap";

// A contextual historical illustration, not a reconstruction of the fatal events.
// The route is the one completed by the successful summit party.
const route = "M 108 417 L 129 400 141 382 154 379 173 350 187 327 208 316 218 297 243 280 259 277 278 255 300 246 318 237 340 235 349 216 363 210 367 188 385 185 399 168 421 147 434 132 441 113 457 98 467 81 481 61";
const stops = [
  { x: 108, y: 417 }, // Advanced base
  { x: 173, y: 350 }, // Camp I
  { x: 218, y: 297 }, // Camp II
  { x: 318, y: 237 }, // Camp III
  { x: 421, y: 147 }, // Camp IV
  { x: 481, y: 61 }, // Main summit
] as const;

export function NandaDevi1976RouteMap() {
  return (
    <AnimatedExpeditionMap
      id="nanda-devi-1976"
      title="Historical overview of Nanda Devi’s 1976 northern route"
      description="A stylised illustration of Nanda Devi's northwest face and north buttress, with six numbered stages from advanced base to the main summit. The route to the summit was completed by Reichardt, Roskelley and States on 1 September 1976. Devi Unsoeld reached Camp IV, stage five, and did not reach the summit. The artwork does not depict her death or the retreat, and is not a surveyed map."
      legend="1976 route completed by the summit team"
      route={route}
      points={stops}
      animated={false}
      contextNote="Reichardt, Roskelley and States reached the summit on 1 September. Devi Unsoeld reached Camp IV (stage 5), where she died on 8 September; she did not reach the summit."
      labels={
        <>
          <g fill="#fff" fontSize="22" fontWeight="700" paintOrder="stroke" stroke="#293e4c" strokeWidth="4" strokeLinejoin="round">
            <text x="408" y="25" textAnchor="middle">Nanda Devi</text>
            <text x="408" y="44" textAnchor="middle" fontSize="15" fontWeight="500">7,816 m</text>
          </g>
          <g fill="#e7efee" fontSize="16" fontWeight="600" paintOrder="stroke" stroke="#314c59" strokeWidth="4" strokeLinejoin="round">
            <text x="111" y="245" transform="rotate(-15 111 245)">Northwest face</text>
            <text x="294" y="194" transform="rotate(-38 294 194)">North buttress</text>
            <text x="446" y="156" fontSize="17">Camp IV</text>
            <text x="446" y="174" fontSize="14" fontWeight="500">≈ 7,300 m</text>
          </g>
          <g fontSize="17" fontWeight="700" fill="#25424e" paintOrder="stroke" stroke="#e2eae7" strokeWidth="3.5" strokeLinejoin="round">
            <text x="424" y="340">Hanging glacier</text>
            <text x="39" y="462">Advanced base</text>
            <text x="478" y="445" textAnchor="middle">Inner Sanctuary</text>
          </g>
        </>
      }>
      <defs>
        <linearGradient id="nd76-sky" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#273747"/><stop offset=".62" stopColor="#8a9da8"/><stop offset="1" stopColor="#c5d2d1"/>
        </linearGradient>
        <linearGradient id="nd76-snow" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#e9efeb"/><stop offset=".65" stopColor="#aebfc5"/><stop offset="1" stopColor="#718d9c"/>
        </linearGradient>
        <linearGradient id="nd76-rock" x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#879da7"/><stop offset=".5" stopColor="#526c7b"/><stop offset="1" stopColor="#324b59"/>
        </linearGradient>
        <linearGradient id="nd76-glacier" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#dae7e8"/><stop offset=".6" stopColor="#a7c1ca"/><stop offset="1" stopColor="#7395a6"/>
        </linearGradient>
        <linearGradient id="nd76-valley" x1="0" x2=".7" y1="0" y2="1">
          <stop stopColor="#a2b2b5"/><stop offset=".65" stopColor="#5e7a7f"/><stop offset="1" stopColor="#344f54"/>
        </linearGradient>
      </defs>
      <rect width="760" height="490" fill="url(#nd76-sky)"/>
      {/* Enclosing high ridges. */}
      <path fill="#8fa5af" opacity=".65" d="M0 179 48 123 78 145 121 96 157 137 198 118 246 156 283 94 320 144 369 105 410 148 460 112 508 152 566 105 618 142 662 95 712 138 760 117V384H0Z"/>
      <path fill="#d2dcdd" opacity=".8" d="M0 179 48 123 78 145 121 96 157 137 149 154 121 117 89 155 76 164 48 145 9 196Z M618 142 662 95 712 138 760 117V136L714 156 663 117 635 152Z"/>
      {/* The broad northwest face, rising from the deep sanctuary basin. */}
      <path fill="url(#nd76-rock)" d="M481 61 510 73 532 103 550 110 573 142 607 160 631 197 654 208 682 247 712 272 760 295V429L700 437 625 434 554 421 488 412 425 422 345 416 265 407 187 403 108 417 63 364 35 341 74 302 112 278 130 239 171 207 208 182 250 157 300 144 339 120 379 111 419 94 451 83Z"/>
      <path fill="url(#nd76-snow)" d="M481 61 451 83 419 94 379 111 339 120 300 144 250 157 208 182 171 207 130 239 112 278 74 302 35 341 63 364 90 345 127 310 155 292 193 250 233 217 268 200 304 184 346 158 390 144 430 116 455 109Z"/>
      <path fill="#b8c9ce" d="M300 144 250 157 208 182 171 207 130 239 112 278 74 302 35 341 63 364 82 352 114 321 150 302 192 261 233 226 268 206 306 192 331 165Z"/>
      <path fill="#eef2ec" d="m481 61 29 12 22 30 18 7 23 32 34 18 24 37 23 11 28 39 30 25 48 23v17l-56-21-30-28-34-38-22-11-28-40-30-12-23-34-17-8-24-30Z"/>
      <path fill="#6e8793" d="m509 93 23 42 21 18 26 47 30 21 19 41 35 36-18-37-19-48-35-24-23-45-23-16Z"/>
      <path fill="#bcced1" d="m532 155 16 34 22 34 10 31 24 40-29-25-12-31-18-25-17-39Z"/>
      <path fill="#42606e" d="m276 172-22 37-27 47-51 59-34 45-18 37 49-32 36-50 31-31 41-71Z"/>
      <path fill="#d1dce0" d="m265 180-13 31-26 40-22 30 23-16 32-46 22-32Z"/>
      <path fill="#4d6978" d="m347 153-21 50-19 49-35 57-20 51 41-36 28-49 16-48 24-47Z"/>
      <path fill="#b5c5ca" d="m336 169-24 61-29 60-15 30 29-37 32-63 15-43Z"/>
      <path fill="#c7d4d6" d="m179 228-22 38-24 24-13 32 28-32 32-34 8-26Z"/>
      <path fill="#6c8895" d="m221 223-17 41-36 45-9 25 20-15 32-41 17-38Z"/>
      {/* Hanging glacier descending the northwest face, to the side of the route. */}
      <path fill="url(#nd76-glacier)" d="M461 197 484 188 509 198 532 211 543 239 568 261 584 294 572 315 587 335 570 352 548 349 527 360 502 353 482 368 464 358 439 368 421 348 397 353 379 334 394 314 423 290 431 258 448 235Z"/>
      <path fill="#dbe7e7" d="m461 197 23-9 25 10 23 13 11 28 25 22 16 33-12 21 15 20-17 17-17-6 8-21-10-19 7-21-16-21-19-12-12-25-26-13-28-4Z"/>
      <path fill="#809faa" d="m482 208-13 30-22 37-6 30-28 28 10 17 19-14 19-32 6-25 15-21 18-32Z"/>
      <g fill="none" stroke="#6e92a0" strokeWidth="2" opacity=".86">
        <path d="m451 272 28-4 21 13 31-2 26 11M428 304l29-7 22 14 27-7 20 10 31-3M408 334l23-8 21 12 28-8 18 13 26-8 22 10M475 246l18 9 21-3 19 11"/>
      </g>
      {/* Foreground ridge: lower mixed ground, high shelf, then the steep northern buttress. */}
      <path fill="url(#nd76-rock)" d="M481 61 467 81 457 98 441 113 434 132 421 147 399 168 385 185 367 188 363 210 349 216 340 235 318 237 300 246 278 255 259 277 243 280 218 297 208 316 187 327 173 350 154 379 141 382 129 400 108 417 92 419 107 388 124 363 145 335 158 313 175 293 192 277 219 260 236 246 270 226 300 217 312 185 338 174 349 148 378 139 401 119 426 109 446 90Z"/>
      <path fill="#cdd9d9" d="M481 61 467 81 457 98 441 113 434 132 421 147 399 168 385 185 367 188 363 210 349 216 340 235 318 237 300 246 278 255 259 277 243 280 218 297 208 316 187 327 173 350 154 379 141 382 129 400 108 417 92 419 112 387 139 354 163 325 189 291 218 274 252 254 280 235 310 227 325 201 340 188 349 163 376 153 400 137 426 124 444 104 456 84Z"/>
      <path fill="#4b6571" d="m349 148 29-9 23-20 25-10 18-20-12 33-26 16-24 31-15 19-18 4 8-23Z"/>
      <path fill="#e7efec" d="m270 226 30-9 12-32 10 22-12 20-30 8-28 19-34 20 18-28Z"/>
      <path fill="#7f969f" d="m163 325 26-34 29-17-15 25-23 25-20 33-23 25Z"/>
      {/* Foreground moraine and basin, with no memorial or death imagery. */}
      <path fill="url(#nd76-valley)" d="M0 343 66 356 108 417 163 422 209 407 268 420 331 422 382 404 432 419 486 399 548 416 601 397 654 413 716 394 760 402V490H0Z"/>
      <path fill="#9cb2b3" opacity=".7" d="m210 423 46-9 77 13 49-18 50 15 53-18 63 16 53-18 53 19 63-25 43 7v19l-46-8-59 21-53-12-54 15-60-17-55 21-47-18-49 17Z"/>
      <path fill="#536f75" d="M0 402 44 392 72 414 92 419 118 442 152 448 173 469 210 490H0Z M760 358 732 346 698 367 664 375 646 402 606 410 587 443 555 461 536 490H760Z"/>
      <path fill="#a0b2b5" d="m0 402 44-10 28 22 20 5 26 23 34 6 21 21 37 21-44-12-20-17-39-7-25-26-18-3-21-19-43 13Z m760-44-28-12-34 21-34 8-18 27-40 8-19 33-32 18-19 29 34-22 27-13 19-33 41-8 16-29 34-6 27-20 26 15Z"/>
      <g fill="#d8b47f" stroke="#4d625a" strokeWidth="1.3"><path d="M80 433 89 420 99 433Z"/><path d="M97 442 105 430 114 442Z"/></g>
    </AnimatedExpeditionMap>
  );
}
