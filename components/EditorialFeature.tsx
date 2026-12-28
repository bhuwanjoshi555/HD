import type { Block } from "@/lib/articles";

export function CitedText({ text }: { text: string }) {
  return <>{text.split(/(\[\d+\])/g).map((part, index) => {
    const match = /^\[(\d+)\]$/.exec(part);
    return match ? <sup className="source-marker" key={index}><a href={`#source-${match[1]}`} aria-label={`Source ${match[1]}`}>{part}</a></sup> : part;
  })}</>;
}

export function headingId(title: string) {
  return title.toLowerCase().replace(/[–—]/g, "-").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type StructuredBlock = Extract<Block, {facts: unknown} | {timeline: unknown} | {route: unknown} | {profiles: unknown} | {references: unknown}>;

export function EditorialFeature({ block }: { block: StructuredBlock }) {
  if ("facts" in block) return (
    <aside className="feature-factbox" aria-label="Expedition fact sheet">
      <h2 className="feature-panel-title">Expedition at a glance</h2>
      <dl className="feature-facts">
        {block.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <span className="feature-fact-note"><CitedText text={fact.note} /></span>}</div>)}
      </dl>
      {block.note && <p className="feature-note"><CitedText text={block.note}/></p>}
    </aside>
  );
  if ("timeline" in block) return (
    <section className="feature-panel" aria-label="Timeline of the road to Everest">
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
      <div className="route-heading"><span>1953 route profile</span><h3>South Col · Southeast Ridge</h3><p>Base camp to summit</p></div>
      <ol className="route-stages">
        {block.route.map((stage,index) => (
          <li key={stage.label} className={index === block.route.length-1 ? "route-summit": ""}>
            <span className="route-node" aria-hidden="true"/>
            <div className="route-content"><div className="route-label"><strong>{stage.label}</strong>{stage.level && <span className="route-elevation">{stage.level}</span>}</div>
            <p>{stage.detail}</p></div>
          </li>
        ))}
      </ol>
      <figcaption className="route-caption"><CitedText text={block.note}/></figcaption>
    </figure>
  );
  return <ol className="feature-sources">
    {block.references.map(ref => <li key={ref.id} id={`source-${ref.id}`}><a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.title}</a><p>{ref.description}</p></li>)}
  </ol>;
}
