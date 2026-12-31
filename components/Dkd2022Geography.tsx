/** Original schematic relief of the Dokriani Bamak basin, not an accident reconstruction. */
export function Dkd2022Geography() {
  return (
    <figure className="route-figure expedition-geography">
      <div className="route-heading">
        <span>Garhwal Himalaya · Uttarkashi</span>
        <h3>The mountains above Dokriani Bamak</h3>
        <p>Draupadi Ka Danda II and its glacial surroundings</p>
      </div>
      <svg className="changabang-map-art" viewBox="0 0 760 420" role="img" aria-labelledby="dkd-2022-map-title dkd-2022-map-desc">
        <title id="dkd-2022-map-title">Schematic relief of the Dokriani Bamak glacier basin</title>
        <desc id="dkd-2022-map-desc">Stylised view into the basin from the northwest. Jaonli, 6632 metres, bounds the glacier to the east; Draupadi Ka Danda I, 5716 metres, to the south; Draupadi Ka Danda II, 5670 metres, to the west. Glacier meltwater forms the Din Gad stream, a tributary of the Bhagirathi River. No training route, camp or avalanche location is plotted.</desc>
        <defs>
          <linearGradient id="dkd-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#294756"/><stop offset=".7" stopColor="#9ab7bf"/><stop offset="1" stopColor="#dbe4dd"/></linearGradient>
          <linearGradient id="dkd-ice" x1="0" y1="0" x2=".6" y2="1"><stop stopColor="#f6f7ef"/><stop offset=".48" stopColor="#d1e2e1"/><stop offset="1" stopColor="#8daeb8"/></linearGradient>
          <linearGradient id="dkd-rock" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b3c7ca"/><stop offset=".5" stopColor="#718c97"/><stop offset="1" stopColor="#3d5863"/></linearGradient>
          <linearGradient id="dkd-valley" x1="0" y1="0" x2=".2" y2="1"><stop stopColor="#9baea3"/><stop offset="1" stopColor="#52766b"/></linearGradient>
          <linearGradient id="dkd-water" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b4dbe2"/><stop offset="1" stopColor="#7eb5bf"/></linearGradient>
        </defs>
        <rect width="760" height="420" fill="url(#dkd-sky)"/>
        {/* Distant ranges, deliberately schematic. */}
        <path fill="#91aab2" d="M0 155 46 104 83 136 132 94 191 130 235 78 274 114 311 84 363 123 405 92 448 140 493 99 535 128 579 83 621 113 669 79 707 120 760 92V320H0Z"/>
        <path fill="#c3d4d6" d="M0 155 46 104 83 136 132 94 191 130 175 142 133 112 84 153 47 122 0 176Z M579 83 621 113 669 79 707 120 760 92V110L709 138 669 99 623 131Z"/>
        {/* Eastern summit: Jaonli. */}
        <path fill="url(#dkd-ice)" d="M0 250 25 208 68 169 94 129 130 103 158 65 185 107 202 118 235 165 275 191 309 246 283 285 194 318 87 307 0 287Z"/>
        <path fill="url(#dkd-rock)" d="M158 65 185 107 202 118 235 165 275 191 309 246 283 285 194 318 180 279 175 229 156 180 164 137Z"/>
        <path fill="#eff4ef" d="M158 65 185 107 202 118 235 165 275 191 309 246 296 253 272 210 224 181 199 140 177 130Z"/>
        <path fill="#bccfd2" d="M144 111 129 150 103 172 85 210 38 258 71 258 104 223 123 187 145 162 153 130Z"/>
        <path fill="#5c7784" d="M184 148 194 182 214 225 264 277 230 275 203 240 184 202 173 177Z"/>
        <path fill="#c9dcdd" d="M166 183 182 221 190 261 216 292 201 301 181 269 173 233 154 200Z"/>
        {/* Southern summit: DKD I, connected by surrounding ridges. */}
        <path fill="url(#dkd-ice)" d="M230 246 258 204 284 185 310 159 337 151 377 112 403 143 421 155 451 188 474 210 518 263 499 309 408 323 326 305 270 287Z"/>
        <path fill="url(#dkd-rock)" d="M377 112 403 143 421 155 451 188 474 210 518 263 499 309 408 323 389 275 382 222 368 182 381 151Z"/>
        <path fill="#edf3ee" d="M377 112 403 143 421 155 451 188 474 210 518 263 504 273 470 231 437 201 416 173 395 161Z"/>
        <path fill="#c5d5d7" d="m357 142-24 28-42 33-29 42 26 9 30-34 25-20 23-39Z"/>
        <path fill="#6b8793" d="m407 184 19 39 26 46 28 25-38-14-29-39-16-35Z"/>
        {/* Western summit: DKD II. */}
        <path fill="url(#dkd-ice)" d="M428 284 463 234 493 208 516 176 543 160 573 122 599 153 621 165 650 200 690 225 726 266 760 290V345L648 333 551 344 476 324Z"/>
        <path fill="url(#dkd-rock)" d="M573 122 599 153 621 165 650 200 690 225 726 266 760 290V345L648 333 588 334 584 288 572 244 582 207 570 169Z"/>
        <path fill="#eef2ee" d="M573 122 599 153 621 165 650 200 690 225 726 266 760 290V306L718 283 677 241 640 221 611 184 593 175Z"/>
        <path fill="#a7bcc0" d="m557 158-26 37-23 31-30 27-19 40 25-13 26-33 27-25 21-37Z"/>
        <path fill="#b8cfd1" d="m596 210 15 40 18 32 29 28-26-6-30-34-14-38Z"/>
        {/* The lower basin surrounds two broad accumulation arms of the glacier. */}
        <path fill="url(#dkd-valley)" d="M0 275 47 265 105 279 162 297 215 285 268 305 315 303 380 318 446 308 500 315 557 297 608 312 674 287 760 307V420H0Z"/>
        <path fill="url(#dkd-ice)" d="M165 205 196 213 215 235 247 254 269 283 305 294 328 278 331 249 346 227 363 194 379 205 387 235 400 266 415 290 408 320 382 341 354 351 333 362 289 366 271 355 284 336 295 321 261 309 231 289 214 268 191 246Z"/>
        <path fill="#ecf3ed" d="M165 205 196 213 215 235 247 254 269 283 305 294 328 278 331 249 346 227 363 194 379 205 387 235 400 266 415 290 398 301 384 274 370 232 355 250 345 283 320 304 287 309 258 291 238 270 203 251Z"/>
        <path fill="#a5c4c9" d="M299 306 339 300 374 308 392 322 367 341 339 347 318 364 289 366 271 355 287 341 309 330 331 320Z"/>
        <path fill="none" stroke="#7da4af" strokeWidth="2" opacity=".7" d="M202 235 211 249 230 255 M237 273 249 269 261 279 M333 277 349 271 366 279 M300 314 321 307 342 315 M333 340 349 330 370 329 M290 354 306 345 319 350"/>
        {/* Din Gad begins below the glacier snout. This is water, not a climbing line. */}
        <path fill="none" stroke="#476e70" strokeWidth="17" strokeLinecap="round" d="M302 360Q282 377 246 381T190 396Q178 407 140 420"/>
        <path fill="none" stroke="url(#dkd-water)" strokeWidth="9" strokeLinecap="round" d="M302 360Q282 377 246 381T190 396Q178 407 140 420"/>
        <path fill="#5c7b70" d="M0 311 48 302 91 319 137 347 157 375 128 395 96 420H0Z M760 313 720 300 675 320 632 339 590 352 565 377 531 420H760Z"/>
        <path fill="#acc0b4" d="M0 311 48 302 91 319 137 347 157 375 147 379 128 354 88 334 45 318 0 327Z M760 313 720 300 675 320 632 339 590 352 565 377 531 420 554 412 577 385 604 363 647 350 681 335 721 316 760 326Z"/>
        <path fill="#3f655b" d="M0 385 31 367 64 372 104 397 124 420H0Z M760 367 718 355 681 374 648 388 617 420H760Z"/>
        {/* Direct feature labels — no accident symbols or route. */}
        <g fill="#f3f5ef" stroke="#263f4b" strokeWidth="2">
          <circle cx="158" cy="65" r="5.5"/><circle cx="377" cy="112" r="5.5"/><circle cx="573" cy="122" r="5.5"/>
        </g>
        <g fill="none" stroke="#f0f3ef" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M158 59V49"/><path d="M377 106V79"/><path d="M573 116 596 87 596 78"/>
          <path d="M420 320H451L467 336"/><path d="M235 384 219 365H183"/>
        </g>
        <g fill="#fff" stroke="#253f4b" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke" fontSize="20" fontWeight="700">
          <text x="158" y="24" textAnchor="middle">Jaonli</text>
          <text x="158" y="43" textAnchor="middle" fontSize="15" fontWeight="500">6,632 m · east</text>
          <text x="377" y="53" textAnchor="middle">DKD I</text>
          <text x="377" y="72" textAnchor="middle" fontSize="15" fontWeight="500">5,716 m · south</text>
          <text x="596" y="52" textAnchor="middle">DKD II</text>
          <text x="596" y="71" textAnchor="middle" fontSize="15" fontWeight="500">5,670 m · west</text>
          <text x="470" y="353" fontSize="18">Dokriani Bamak</text>
          <text x="470" y="371" fontSize="15" fontWeight="500">Glacier</text>
          <text x="179" y="360" textAnchor="end" fontSize="18">Din Gad</text>
        </g>
      </svg>
      <div className="expedition-geography-details">
        <div>
          <strong>The Dokriani Bamak basin</strong>
          <p>Jaonli rises on the eastern side, DKD I on the south and DKD II on the west. NIM conducted glacier training in this mountain region in 2022.</p>
        </div>
        <div>
          <strong>DKD II · 5,670 m</strong>
          <p>The mountain used for the advanced course summit exercise, distinct from the slightly higher DKD I summit.</p>
        </div>
        <div>
          <strong>From ice to river</strong>
          <p>Dokriani Bamak melts into Din Gad, which joins the Bhagirathi in the upper Ganga basin.</p>
        </div>
      </div>
      <figcaption className="route-caption">Original Himalayan Dispatch illustration, informed by Kondo&apos;s expedition account in the <em>Himalayan Journal</em> and a 2022 <em>Frontiers in Water</em> study of Dokriani Bamak. Relief and distances are schematic, not a topographic or navigational map. No exact climbing route or avalanche location is plotted.</figcaption>
    </figure>
  );
}
