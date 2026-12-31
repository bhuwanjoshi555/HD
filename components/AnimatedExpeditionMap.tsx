"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type MapPoint = { x: number; y: number };
type MapProps = {
  id: string;
  title: string;
  description: string;
  legend: string;
  route: string;
  points: readonly MapPoint[];
  children: ReactNode;
  labels?: ReactNode;
  animated?: boolean;
  contextNote?: string;
};

/** A shared replayable route layer for original expedition illustrations. */
export function AnimatedExpeditionMap({ id, title, description, legend, route, points, children, labels, animated = true, contextNote }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    const map = mapRef.current;
    if (!animated || !map || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setReplay(value => value + 1);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(map);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <div className="changabang-map" ref={mapRef}>
      <svg className="changabang-map-art" viewBox="0 0 760 490" role="img" aria-labelledby={`${id}-map-title ${id}-map-desc`}>
        <title id={`${id}-map-title`}>{title}</title>
        <desc id={`${id}-map-desc`}>{description}</desc>
        {children}
        <path d={route} fill="none" stroke="#162f37" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" opacity=".9"/>
        <path d={route} fill="none" stroke="#fff1bf" strokeWidth="4" strokeDasharray="5 6" strokeLinejoin="round" strokeLinecap="round"/>
        <path key={replay} className={animated && replay ? "changabang-route-trace is-playing" : "changabang-route-trace"} d={route} pathLength="1" fill="none" stroke="#ffb351" strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round"/>
        <g textAnchor="middle" dominantBaseline="central">
          {points.map((point, index) => (
            <g key={index} transform={`translate(${point.x} ${point.y})`}>
              <circle r="15.5" fill={index === points.length - 1 ? "#b76028" : "#173640"} stroke="#ffffff" strokeWidth="2.5"/>
              <text y=".5" fill="#fff" fontSize="19" fontWeight="700">{index + 1}</text>
            </g>
          ))}
        </g>
        {labels}
      </svg>
      <div className="changabang-map-toolbar">
        <div className="changabang-map-legend"><span aria-hidden="true" />{legend}</div>
        {animated && <button type="button" className="changabang-map-replay" onClick={() => setReplay(value => value + 1)}>
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 1 3 6.7M3 12V5m0 7h7"/></svg>
          Replay ascent
        </button>}
      </div>
      {contextNote && <p className="changabang-map-note"><strong>{contextNote}</strong></p>}
      <p className="changabang-map-note">Original Himalayan Dispatch illustration. Schematic perspective; not a topographic or navigational map. Numbers correspond to the stages below.</p>
    </div>
  );
}
