import type { Block } from "@/lib/articles";
import { Humla2026Peaks } from "./Humla2026Peaks";
import { NangaParbatSkiProfile } from "./NangaParbatSkiProfile";
import { ChangabangRouteMap } from "./ChangabangRouteMap";
import { EverestRouteMap } from "./EverestRouteMap";
import { AnnapurnaRouteMap } from "./AnnapurnaRouteMap";
import { NandaDevi1936RouteMap } from "./NandaDevi1936RouteMap";
import { NandaDevi1976RouteMap } from "./NandaDevi1976RouteMap";
import { NandaDeviEast2019Geography } from "./NandaDeviEast2019Geography";
import { Dkd2022Geography } from "./Dkd2022Geography";
import { KobuschWestRidgeMap } from "./KobuschWestRidgeMap";
import { KobuschElevationSnapshot } from "./KobuschElevationSnapshot";
import { BroadPeakWinterMap } from "./BroadPeakWinterMap";
import { KedartalGeography } from "./KedartalGeography";
import { Gangapurna2026Geography } from "./Gangapurna2026Geography";
import { HimalayanAvalanche2026Map } from "./HimalayanAvalanche2026Map";
import { NirmalPurjaLegacyMap } from "./NirmalPurjaLegacyMap";
import { IndianMountaineering2026Map } from "./IndianMountaineering2026Map";
import { Karakoram2026Map } from "./Karakoram2026Map";
import { Everest2026Routes, Everest2026SummitChart } from "./Everest2026Routes";
import { Manaslu2026RouteMap } from "./Manaslu2026RouteMap";

/** Keep editorial reference IDs in source data, but omit them from displayed prose. */
export function CitedText({ text }: { text: string }) {
  return <>{text.replace(/\s*\[\d+\]/g, "").trim()}</>;
}

export function headingId(title: string) {
  return title.toLowerCase().replace(/[–—]/g, "-").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type StructuredBlock = Extract<Block, {facts: unknown} | {timeline: unknown} | {route: unknown} | {geography: unknown} | {profiles: unknown} | {references: unknown}>;

export function EditorialFeature({ block }: { block: StructuredBlock }) {
  if ("geography" in block) {
    if (block.geography === "humla-2026-peaks") return <Humla2026Peaks />;
    if (block.geography === "nanga-parbat-ski-2026") return <NangaParbatSkiProfile />;
    if (block.geography === "avalanche-2026-region") return <HimalayanAvalanche2026Map />;
    if (block.geography === "purja-2019-legacy") return <NirmalPurjaLegacyMap />;
    if (block.geography === "india-2026-region") return <IndianMountaineering2026Map />;
    if (block.geography === "karakoram-2026-region") return <Karakoram2026Map />;
    if (block.geography === "everest-2026-routes") return <Everest2026Routes />;
    if (block.geography === "everest-2026-summits") return <Everest2026SummitChart />;
    if (block.geography === "dkd-2022") return <Dkd2022Geography />;
    if (block.geography === "kobusch-elevation-2026") return <KobuschElevationSnapshot />;
    if (block.geography === "broad-peak-winter-2026") return <BroadPeakWinterMap />;
    if (block.geography === "gangapurna-2026") return <Gangapurna2026Geography />;
    return <NandaDeviEast2019Geography />;
  }
  if ("facts" in block) return (
    <aside className="feature-factbox" aria-label={block.factsTitle ?? "Key facts"}>
      <h2 className="feature-panel-title">{block.factsTitle ?? "Key facts"}</h2>
      <dl className="feature-facts">
        {block.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <span className="feature-fact-note"><CitedText text={fact.note} /></span>}</div>)}
      </dl>
      {block.note && <p className="feature-note"><CitedText text={block.note}/></p>}
    </aside>
  );
  if ("timeline" in block) return (
    <section className="feature-panel" aria-label="Expedition timeline">
      <ol className="feature-timeline">
        {block.timeline.map(event => (
          <li key={event.date} className={event.date === "29 May 1953" ? "timeline-milestone" : ""}>
            <span className="timeline-date">{event.date}</span>
            <div><h3>{event.title}</h3><p><CitedText text={event.detail}/></p></div>
          </li>
        ))}
      </ol>
    </section>
  );
  if ("profiles" in block) return (
    <section className="feature-profiles" aria-label="Expedition team profiles">
      {block.profiles.map(person => <article key={person.name} className="feature-person"><p className="feature-role">{person.role}</p><h3>{person.name}</h3><p><CitedText text={person.detail}/></p></article>)}
    </section>
  );
  if ("route" in block) return (
    <figure className="route-figure">
      <div className="route-heading"><span>{block.routeEyebrow ?? "1953 route profile"}</span><h3>{block.routeTitle ?? "South Col · Southeast Ridge"}</h3><p>{block.routeIllustration === "kobusch-west-ridge" ? "Intended line, not a record of ascent" : block.routeIllustration === "kedartal" ? "Gangotri to the glacial lake" : "Base camp to summit"}</p></div>
      {block.routeIllustration === "changabang-1974" && <ChangabangRouteMap />}
      {block.routeIllustration === "everest-1953" && <EverestRouteMap />}
      {block.routeIllustration === "annapurna-1950" && <AnnapurnaRouteMap />}
      {block.routeIllustration === "nanda-devi-1936" && <NandaDevi1936RouteMap />}
      {block.routeIllustration === "nanda-devi-1976" && <NandaDevi1976RouteMap />}
      {block.routeIllustration === "kobusch-west-ridge" && <KobuschWestRidgeMap />}
      {block.routeIllustration === "kedartal" && <KedartalGeography />}
      {block.routeIllustration === "manaslu-2026" && <Manaslu2026RouteMap />}
      <ol className={`route-stages${block.routeIllustration ? " numbered-route-stages" : ""}`}>
        {block.route.map((stage,index) => (
          <li key={stage.label} className={index === block.route.length-1 ? "route-summit": ""}>
            <span className="route-node" aria-hidden="true">{block.routeIllustration ? index + 1 : null}</span>
            <div className="route-content"><div className="route-label"><strong>{stage.label}</strong>{stage.level && <span className="route-elevation">{stage.level}</span>}</div>
            <p>{stage.detail}</p></div>
          </li>
        ))}
      </ol>
      <figcaption className="route-caption"><CitedText text={block.note}/></figcaption>
    </figure>
  );
  return <ul className="feature-sources">
    {block.references.map(ref => <li key={ref.id} id={`source-${ref.id}`}><a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.title}</a><p>{ref.description}</p></li>)}
  </ul>;
}
