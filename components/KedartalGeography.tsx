/** Original schematic relief, illustrating the ordinary trail rather than the October 2026 group's movements. */
export function KedartalGeography() {
  const route = "M565 424 586 408 599 390 582 373 607 359 590 340 570 329 545 318 524 308 504 298 479 288 460 274";
  return (
    <div className="changabang-map">
      <svg className="changabang-map-art" viewBox="0 0 760 460" role="img" aria-labelledby="kedartal-map-title kedartal-map-desc">
        <title id="kedartal-map-title">Kedartal and the Kedar Ganga valley</title>
        <desc id="kedartal-map-desc">Stylised south-facing valley panorama. Bhrigupanth, 6772 metres, rises to the east; Thalay Sagar, 6904 metres, to the south; Jogin I, 6465 metres, to the southwest. The turquoise Kedartal lake sits beside Kedar Bamak glacier. Kedar Ganga drains north to the Bhagirathi at Gangotri. Four numbered points show the general trekking stages from Gangotri through Bhoj Kharak and Kedar Kharak to Kedartal. The illustration is not a record of the 2026 party or an exact route or accident location.</desc>
        <defs>
          <linearGradient id="kt-sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#274a5e"/><stop offset=".7" stopColor="#a1c0c6"/><stop offset="1" stopColor="#e0e8df"/></linearGradient>
          <linearGradient id="kt-rock" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#a5bcc2"/><stop offset=".52" stopColor="#627d8c"/><stop offset="1" stopColor="#344e5b"/></linearGradient>
          <linearGradient id="kt-snow" x1="0" x2=".8" y1="0" y2="1"><stop stopColor="#f3f6f0"/><stop offset=".55" stopColor="#d3e0df"/><stop offset="1" stopColor="#9cb4ba"/></linearGradient>
          <linearGradient id="kt-glacier" x1="0" x2=".5" y1="0" y2="1"><stop stopColor="#e8f0eb"/><stop offset=".6" stopColor="#b6d0d2"/><stop offset="1" stopColor="#8caab4"/></linearGradient>
          <linearGradient id="kt-land" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#9eac9d"/><stop offset=".5" stopColor="#72907f"/><stop offset="1" stopColor="#365f53"/></linearGradient>
          <linearGradient id="kt-lake" x1="0" x2=".3" y1="0" y2="1"><stop stopColor="#b8d9d3"/><stop offset=".48" stopColor="#55a39d"/><stop offset="1" stopColor="#267b78"/></linearGradient>
        </defs>
        <rect width="760" height="460" fill="url(#kt-sky)"/>
        {/* Distant ridgelines in the valley's enclosing mountain ring. */}
        <path fill="#8daab2" d="M0 158 47 106 87 142 127 93 169 126 207 86 259 137 304 99 352 128 403 91 457 131 503 103 549 139 598 91 647 131 706 84 760 123V339H0Z"/>
        <path fill="#cbdcdd" d="M0 158 47 106 87 142 127 93 169 126 154 139 127 110 88 161 48 125 0 177Z M647 131 706 84 760 123V145L707 105 657 150Z"/>
        {/* Bhrigupanth on the eastern side of the valley. */}
        <path fill="url(#kt-snow)" d="M0 269 27 224 65 201 93 151 122 123 151 92 175 119 201 134 232 179 267 198 294 240 281 284 211 304 118 297 0 321Z"/>
        <path fill="url(#kt-rock)" d="M151 92 175 119 201 134 232 179 267 198 294 240 281 284 211 304 184 257 159 206 167 164Z"/>
        <path fill="#f0f3ed" d="M151 92 175 119 201 134 232 179 267 198 294 240 282 248 257 219 219 198 192 154 169 141Z"/>
        <path fill="#aac0c4" d="M136 123 108 156 87 203 49 247 82 227 109 204 128 168 144 144Z"/>
        <path fill="#69838e" d="M183 166 202 220 228 254 250 276 215 258 193 226 176 193Z"/>
        {/* Thalay Sagar's characteristic steep, dark pinnacle. */}
        <path fill="url(#kt-rock)" d="M190 269 235 218 260 175 278 151 300 118 322 96 341 60 360 97 377 112 395 153 422 181 452 229 479 264 450 308 353 323 263 307Z"/>
        <path fill="url(#kt-snow)" d="M341 60 322 96 300 118 278 151 260 175 235 218 190 269 235 286 271 260 293 219 314 189 317 147 334 110Z"/>
        <path fill="#516d7b" d="M341 60 360 97 377 112 395 153 422 181 452 229 479 264 450 308 402 274 376 229 366 181 354 134Z"/>
        <path fill="#eef3ef" d="M341 60 360 97 377 112 395 153 422 181 452 229 479 264 465 271 437 242 405 203 385 169 366 133 351 120Z"/>
        <path fill="#d8e6e4" d="M334 110 317 147 314 189 293 219 271 260 294 246 324 206 327 169Z"/>
        <path fill="#91aab1" d="M351 126 366 181 376 229 402 274 381 251 354 208 344 173Z"/>
        <path fill="#d1e0df" d="M377 161 394 195 410 230 437 259 419 252 398 229 383 198Z"/>
        {/* Jogin massif on the southwestern side. */}
        <path fill="url(#kt-snow)" d="M401 252 447 216 473 182 507 154 528 124 551 99 575 128 592 147 621 176 649 191 684 233 720 252 760 291V325L674 322 581 309 478 306Z"/>
        <path fill="url(#kt-rock)" d="M551 99 575 128 592 147 621 176 649 191 684 233 720 252 760 291V325L674 322 585 295 555 251 549 202 562 165Z"/>
        <path fill="#eef3ee" d="M551 99 575 128 592 147 621 176 649 191 684 233 720 252 760 291V305L711 269 673 247 635 210 607 192 582 166 565 148Z"/>
        <path fill="#9bb7bb" d="M540 138 516 179 484 203 464 236 484 244 506 211 533 191 545 165Z"/>
        <path fill="#bdcfd0" d="m575 174 18 43 17 40 29 32-30-14-16-31-17-38Z"/>
        {/* Lower valley, glacier, and the lake beside its western moraine. */}
        <path fill="url(#kt-land)" d="M0 277 65 260 104 278 161 288 222 272 279 282 326 265 389 274 446 258 511 284 565 268 630 283 701 270 760 294V460H0Z"/>
        <path fill="url(#kt-glacier)" d="M271 211 298 231 326 257 349 278 376 292 377 310 355 328 330 329 313 312 300 292 274 275 250 251Z"/>
        <path fill="#cedfe0" d="M410 236 393 257 383 279 363 293 346 286 363 269 380 250 395 227Z"/>
        <path fill="none" stroke="#829fab" strokeWidth="2" opacity=".75" d="M278 246 296 240 317 256 M297 276 314 269 332 284 M320 303 339 297 357 307 M383 268 395 270"/>
        <path fill="#778b82" d="M384 263 400 249 430 238 462 249 479 269 461 299 422 315 395 295Z"/>
        <path fill="url(#kt-lake)" stroke="#c5d9cf" strokeWidth="2" d="M407 254Q433 237 451 250Q473 263 462 276Q445 299 421 303Q401 294 400 280Q399 265 407 254Z"/>
        <path fill="#cbe1d9" opacity=".53" d="M412 255 421 268 431 257 440 269 450 255 458 265 443 286 431 278 420 289 407 276Z"/>
        <path fill="none" stroke="#d3e8e0" strokeWidth="1.6" opacity=".8" d="M410 278 451 274 M416 288 441 284 M416 263 438 260"/>
        {/* Kedar Ganga flows out of the glacial basin toward Gangotri. */}
        <path fill="none" stroke="#476b70" strokeWidth="13" strokeLinecap="round" d="M355 321Q390 341 430 352T455 385Q438 406 476 430"/>
        <path fill="none" stroke="#a9d3db" strokeWidth="7" strokeLinecap="round" d="M355 321Q390 341 430 352T455 385Q438 406 476 430"/>
        <path fill="none" stroke="#a9d3db" strokeWidth="4" d="M420 302Q406 319 381 332"/>
        {/* Meadows and wooded lower slopes at the valley entrance. */}
        <path fill="#86a287" d="M475 290 514 278 552 294 597 303 639 330 620 351 568 347 526 322 492 313Z"/>
        <path fill="#577f6e" d="M0 300 51 289 102 310 165 330 218 356 247 383 204 415 165 460H0Z M760 308 719 295 671 314 646 348 622 381 596 406 570 460H760Z"/>
        <path fill="#a2b9a8" d="M0 300 51 289 102 310 165 330 218 356 247 383 231 386 210 369 159 343 99 324 50 303 0 315Z M760 308 719 295 671 314 646 348 622 381 596 406 570 460 595 448 614 414 640 388 661 353 682 328 719 310 760 322Z"/>
        <g stroke="#294d43" strokeWidth="1" strokeLinejoin="round" fill="#355f50">
          {[[42,365],[76,351],[100,380],[126,367],[156,399],[33,419],[77,435],[124,423],[180,411],[690,361],[724,344],[711,404],[674,420],[738,436],[641,407]].map(([x,y],i)=><path key={i} d={`M${x} ${y-21}l-5 11h3l-7 12h5l-11 15h30l-11-15h5l-7-12h3Z`}/>)}
        </g>
        {/* Bhagirathi at the valley entrance. */}
        <path fill="none" stroke="#456e74" strokeWidth="23" strokeLinecap="round" d="M260 440Q368 420 476 430T650 458"/>
        <path fill="none" stroke="#a8d3db" strokeWidth="13" strokeLinecap="round" d="M260 440Q368 420 476 430T650 458"/>
        {/* Ordinary trail only; not a GPS trace of the trekking party. */}
        <path d={route} fill="none" stroke="#243f45" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"/>
        <path d={route} fill="none" stroke="#ffca79" strokeWidth="4" strokeDasharray="7 6" strokeLinejoin="round" strokeLinecap="round"/>
        <g textAnchor="middle" dominantBaseline="central">
          {[[565,424],[607,359],[524,308],[460,274]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><circle r="13.5" fill="#1b3b42" stroke="#fff" strokeWidth="2.2"/><text y=".5" fontSize="17" fontWeight="700" fill="#fff">{i+1}</text></g>)}
        </g>
        <g fill="none" stroke="#eef3ec" strokeWidth="1.7" strokeLinecap="round">
          <path d="M151 87V71"/><path d="M341 55V48"/><path d="M551 94V77"/>
          <path d="M449 256 473 237 506 237"/><path d="M594 353 576 344 560 344"/>
          <path d="M535 297 551 286"/><path d="M579 424 605 415"/><path d="M389 348 367 367 325 367"/>
          <path d="M337 293 314 314 278 314"/>
        </g>
        <g fill="#fff" stroke="#263f49" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round" fontSize="20" fontWeight="700">
          <text x="151" y="43" textAnchor="middle">Bhrigupanth</text><text x="151" y="62" textAnchor="middle" fontSize="15" fontWeight="500">6,772 m</text>
          <text x="341" y="22" textAnchor="middle">Thalay Sagar</text><text x="341" y="41" textAnchor="middle" fontSize="15" fontWeight="500">6,904 m</text>
          <text x="551" y="48" textAnchor="middle">Jogin I</text><text x="551" y="67" textAnchor="middle" fontSize="15" fontWeight="500">6,465 m</text>
          <text x="510" y="230" fontSize="19">Kedartal</text><text x="510" y="248" fontSize="15" fontWeight="500">Above 4,700 m</text>
          <text x="555" y="283" fontSize="17">Kedar Kharak</text>
          <text x="555" y="348" textAnchor="end" fontSize="17">Bhoj Kharak</text>
          <text x="609" y="410" fontSize="17">Gangotri</text>
          <text x="273" y="310" textAnchor="end" fontSize="17">Kedar Bamak</text>
          <text x="321" y="372" textAnchor="end" fontSize="17">Kedar Ganga</text>
          <text x="318" y="450" fontSize="17">Bhagirathi</text>
        </g>
      </svg>
      <div className="changabang-map-toolbar">
        <div className="changabang-map-legend kobusch-intended-legend"><span aria-hidden="true"/>General trekking stages</div>
      </div>
      <p className="changabang-map-note">Original Himalayan Dispatch illustration. Schematic view into the Kedar Ganga valley, not a topographic or navigational map. The ordinary trail is shown in broad stages; no accident location or movements of the October party are plotted.</p>
    </div>
  );
}
