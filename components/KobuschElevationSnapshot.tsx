/** Altitudes in metres, using the 29 December report's tracker snapshot, not live data. */
const readings = [
  { name: "Camp I", value: 5700, detail: "Map marker" },
  { name: "Last fix", value: 5921, detail: "7:42 p.m. Nepal time", observed: true },
  { name: "Lho La", value: 5981, detail: "Map reference" },
  { name: "Camp II", value: 6050, detail: "Map marker · arrival unconfirmed" },
];
export function KobuschElevationSnapshot() {
  return (
    <figure className="route-figure kobusch-snapshot">
      <div className="route-heading">
        <span>29 December 2026 · satellite tracker</span>
        <h3>Between Camp I and Camp II</h3>
        <p>Recorded altitude compared with map reference elevations</p>
      </div>
      <div className="kobusch-elevation-chart">
        <div className="kobusch-axis" aria-hidden="true"><span>5,600 m</span><span>5,850 m</span><span>6,100 m</span></div>
        {readings.map(reading => (
          <div key={reading.name} className={`kobusch-elevation-row${reading.observed ? " observed" : ""}`}>
            <div className="kobusch-elevation-label"><strong>{reading.name}</strong><b>{reading.value.toLocaleString("en-US")} m</b></div>
            <div className="kobusch-elevation-track" aria-hidden="true"><span style={{width:`${(reading.value-5600)/500*100}%`}}/></div>
            <span className="kobusch-elevation-detail">{reading.detail}</span>
          </div>
        ))}
      </div>
      <figcaption className="route-caption">Source: the public expedition tracker, as recorded in this dispatch on 29 December 2026. The graph starts at 5,600 m. Differences are vertical only, not climbing distances. This is a dated snapshot, not live tracking, and does not confirm a Camp II arrival.</figcaption>
    </figure>
  );
}
