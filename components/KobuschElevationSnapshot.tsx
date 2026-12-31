/** Dated progress summary. The 31 December figure is a ground-team estimate, not GPS. */
const readings = [
  { name: "29 Dec · evening fix", value: 5921, detail: "7:42 p.m. Nepal time · tracker" },
  { name: "30 Dec · day's high", value: 6087, detail: "2:13 p.m. Nepal time · tracker" },
  { name: "30 Dec · evening fix", value: 5956, detail: "7:59 p.m. Nepal time · tracker" },
  { name: "31 Dec · reported camp", value: 6400, detail: "Before dark · ground-team report, approximate", approximate: true },
];
export function KobuschElevationSnapshot() {
  return (
    <figure className="route-figure kobusch-snapshot">
      <div className="route-heading">
        <span>29–31 December 2026 · expedition progress</span>
        <h3>Three days on the West Ridge</h3>
        <p>Reported elevations from the renewed winter push</p>
      </div>
      <div className="kobusch-elevation-chart">
        <div className="kobusch-axis" aria-hidden="true"><span>5,500 m</span><span>6,000 m</span><span>6,500 m</span></div>
        {readings.map(reading => (
          <div key={reading.name} className={`kobusch-elevation-row${reading.approximate ? " observed" : ""}`}>
            <div className="kobusch-elevation-label"><strong>{reading.name}</strong><b>{reading.approximate ? "≈ " : ""}{reading.value.toLocaleString("en-US")} m</b></div>
            <div className="kobusch-elevation-track" aria-hidden="true"><span style={{width:`${(reading.value-5500)/1000*100}%`}}/></div>
            <span className="kobusch-elevation-detail">{reading.detail}</span>
          </div>
        ))}
      </div>
      <figcaption className="route-caption">Sources: The Tourism Times (30–31 December) and Everest Chronicle (31 December). The last bar is an approximate camp elevation reported by the ground team, not a satellite fix. The scale begins at 5,500 m; this is not live tracking.</figcaption>
    </figure>
  );
}
