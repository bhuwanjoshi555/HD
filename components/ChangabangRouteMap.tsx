"use client";

import { useEffect, useRef, useState } from "react";

const routePath = "M 89 409 L 109 392 135 387 159 364 188 358 227 316 249 338 271 375 304 401 350 424 378 414 420 392 459 358 505 326 490 307 524 290 500 269 488 245 460 222 434 193 408 164 380 151 351 132 329 124 302 98 280 89 257 66";

const stops = [
  { n: 1, x: 89, y: 409 },
  { n: 2, x: 227, y: 316 },
  { n: 3, x: 350, y: 424 },
  { n: 4, x: 505, y: 326 },
  { n: 5, x: 488, y: 245 },
  { n: 6, x: 408, y: 164 },
  { n: 7, x: 257, y: 66 },
];

export function ChangabangRouteMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [replay, setReplay] = useState(0);

  // Play once when visible; the route is always readable, even without JavaScript.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setReplay(value => value + 1);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(map);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="changabang-map" ref={mapRef}>
      <svg className="changabang-map-art" viewBox="0 0 760 490" role="img" aria-labelledby="changabang-map-title changabang-map-desc">
        <title id="changabang-map-title">Illustrated Changabang 1974 first-ascent route</title>
        <desc id="changabang-map-desc">A not-to-scale mountain panorama. The numbered route crosses Shipton’s Col from the Rhamani Glacier, descends into the Changabang Glacier basin, climbs via the south face of Kalanka to the high camp and Changabang–Kalanka Col, and finishes along Changabang’s east ridge. The numbered route stages are described below.</desc>
        <defs>
          <linearGradient id="cb-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#182f40"/>
            <stop offset="0.7" stopColor="#7996a4"/>
            <stop offset="1" stopColor="#d0dce0"/>
          </linearGradient>
          <linearGradient id="cb-granite" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#e1e7e6"/><stop offset="0.45" stopColor="#91a7ae"/><stop offset="1" stopColor="#435963"/>
          </linearGradient>
          <linearGradient id="cb-ice" x1="0" x2="0.7" y1="0" y2="1">
            <stop stopColor="#eff4f0"/><stop offset="1" stopColor="#a8c7ce"/>
          </linearGradient>
          <linearGradient id="cb-valley" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#c7d6d6"/><stop offset="1" stopColor="#67828b"/>
          </linearGradient>
          <linearGradient id="cb-foreground" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#5d797e"/><stop offset="1" stopColor="#203e47"/>
          </linearGradient>
        </defs>

        <rect width="760" height="490" fill="url(#cb-sky)"/>
        {/* Distant ridges and the glacial basin. These shapes are a schematic, not a digital elevation model. */}
        <path fill="#99b0b7" opacity=".74" d="M0 153 50 130 96 164 155 88 202 151 240 105 302 185 373 132 432 185 492 123 565 151 642 104 702 160 760 89V399H0Z"/>
        <path fill="#becfd2" d="M0 199 57 157 91 182 155 88 188 156 163 144 141 162 134 135 99 188 54 176 15 210Z"/>
        <path fill="#cbd7d7" d="m616 140 26-36 33 29 27 27 58-71v42l-22-9-30 51-26-11-42-29Z"/>
        <path fill="url(#cb-valley)" d="M0 321 124 264 235 309 360 282 515 268 677 252 760 327V490H0Z"/>
        {/* Kalanka, on the right. */}
        <path fill="url(#cb-granite)" d="M408 164 452 128 480 108 511 86 542 64 568 43 589 82 614 103 649 169 684 212 710 313 760 371 602 400 524 345 448 285 389 211Z"/>
        <path fill="url(#cb-ice)" d="m568 43-26 21-31 22-31 22-28 20-44 36 34 24 30-12 16 33 12-49 23-6 18-47 17-12Z"/>
        <path fill="#635f5c" opacity=".55" d="m568 43 21 39 25 21 35 66 35 43 26 101-61-49-19-64-44-52-12-53Z"/>
        <path fill="#f0f3ee" opacity=".87" d="m568 43 7 73 18 34 18 9 29 51 21 13-25-51-25-37-22-60Z"/>
        <path fill="#dce6e5" d="m541 107-19 47-22 6-12 49-18-18-14 23 20 24 27 30 25-13-18-37 18-25Z"/>
        <path fill="#6b8790" d="m607 195 27 52 31 45 26 10 19 11-24-42-13-32-23-32Z"/>
        <path fill="#f1f4ef" opacity=".84" d="m588 175 18 42 16 14 7 24 29 46-27-17-27-46-11-9Z"/>
        {/* Changabang, the steep granite spire at left, and its eastern ridge. */}
        <path fill="url(#cb-granite)" d="M257 66 280 89 302 98 329 124 351 132 380 151 408 164 425 211 439 287 406 334 355 370 244 350 196 299 158 259 145 206 181 164 205 120Z"/>
        <path fill="#e3e8e3" d="M257 66 205 120 181 164 145 206 158 259 183 246 194 212 219 187 233 143Z"/>
        <path fill="#617782" d="m257 66 23 23 22 9 27 26 22 8 29 19 28 13 17 47 14 76-31-20-26-58-52-46-42-29Z"/>
        <path fill="#f0f3ef" d="m257 66 23 23 22 9 27 26 22 8 29 19 28 13 3 12-34-15-35-9-19-18-28-16-19-17Z"/>
        <path fill="#adbdc0" d="m251 92-19 51-13 44-25 25-11 34 17 23 20-26 16-42 20-38Z"/>
        <path fill="#4c6872" d="m258 127 26 46 21 64 21 37 16 55-45-37-26-67-5-43Z"/>
        <path fill="#f0f4ef" d="m233 143-9 39-23 43-7 27 16-20 28-42 13-50 4-31Z"/>
        <path fill="#ccdbda" d="m318 160 32 46 13 37 27 40-23-15-25-45-13-36Z"/>
        {/* Glacier tongues and the foreground ridge across Shipton's Col. */}
        <path fill="url(#cb-ice)" d="M393 279 418 291 449 305 481 310 505 326 475 357 420 389 378 414 350 424 307 438 280 490H526L570 449 575 411 530 361 524 345 505 326 459 290 432 249Z"/>
        <path fill="#789ca5" opacity=".52" d="m460 326-39 48-67 30-44 39-17 47h27l26-43 61-37 48-35 22-39Z"/>
        <path fill="none" stroke="#8aa8ae" strokeWidth="2" opacity=".8" d="m461 336-31 35-44 24m67-22-41 26-58 29m102-19-55 31-30 39m106-63-43 35-9 27m-39-149-14 23-26 21m117 44-26 21"/>
        <path fill="url(#cb-foreground)" d="M0 297 48 273 86 309 119 290 159 334 185 292 227 316 249 338 271 375 302 401 350 424 286 450 243 490H0Z"/>
        <path fill="#9baeb0" d="m0 297 48-24 38 36 33-19 40 44 26-42 42 24 22 22 22 37 31 26 48 23-42-7-44-30-29-41-35-26-9 17-28 12-46-41-30 19-45-29-35 21Z"/>
        <path fill="#314c55" d="m0 404 66-39 44 32 82-38 35-43-23 48-26 44-63 32L50 490H0Z"/>
        <path fill="#bacccb" d="M0 440 89 409 109 392 135 387 159 364 188 358 173 389 135 408 101 430 64 445 25 475 0 478Z"/>
        <path fill="#405e65" d="M760 344 720 344 697 362 667 356 631 387 591 390 570 449 526 490H760Z"/>
        <path fill="#b7c5c4" d="m760 344-40 0-23 18-30-6-36 31-40 3-21 59 35-37 34-12 30-27 28 9 26-20 37 7Z"/>

        {/* Route remains visible beneath its animated highlight. */}
        <path d={routePath} fill="none" stroke="#162f37" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" opacity=".9"/>
        <path d={routePath} fill="none" stroke="#fff1bf" strokeWidth="4" strokeDasharray="5 6" strokeLinejoin="round" strokeLinecap="round"/>
        <path key={replay} className={replay ? "changabang-route-trace is-playing" : "changabang-route-trace"} d={routePath} pathLength="1" fill="none" stroke="#ffb351" strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round"/>
        <g className="changabang-map-points" textAnchor="middle" dominantBaseline="central">
          {stops.map(stop => (
            <g key={stop.n} transform={`translate(${stop.x} ${stop.y})`}>
              <circle r="15.5" fill={stop.n === 7 ? "#b76028" : "#173640"} stroke="#ffffff" strokeWidth="2.5"/>
              <text y=".5" fill="#fff" fontSize="19" fontWeight="700">{stop.n}</text>
            </g>
          ))}
        </g>
        <g className="changabang-peak-labels" fill="#fff" fontSize="22" fontWeight="700" paintOrder="stroke" stroke="#233e4b" strokeWidth="4" strokeLinejoin="round">
          <text x="239" y="29" textAnchor="middle">Changabang</text>
          <text x="239" y="49" textAnchor="middle" fontSize="16" fontWeight="500">6,864 m</text>
          <text x="608" y="29" textAnchor="middle">Kalanka</text>
        </g>
        <g className="changabang-terrain-labels" fontSize="16" fontWeight="600" fill="#203944" paintOrder="stroke" stroke="#dce8e6" strokeWidth="3.5" strokeLinejoin="round">
          <text x="45" y="451">Rhamani Glacier</text>
          <text x="392" y="465">Changabang Glacier</text>
          <text x="298" y="184" transform="rotate(30 298 184)">East ridge</text>
        </g>
      </svg>
      <div className="changabang-map-toolbar">
        <div className="changabang-map-legend"><span aria-hidden="true" /> 1974 ascent route</div>
        <button type="button" className="changabang-map-replay" onClick={() => setReplay(value => value + 1)}>
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 1 3 6.7M3 12V5m0 7h7"/></svg>
          Replay ascent
        </button>
      </div>
      <p className="changabang-map-note">Original Himalayan Dispatch illustration. Schematic perspective; not a topographic or navigational map. Numbers correspond to the stages below.</p>
    </div>
  );
}
