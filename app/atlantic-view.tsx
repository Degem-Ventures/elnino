import seasons from './atlantic.json';

type Season = (typeof seasons)[number];
type Phase = 'ln' | 'en' | 'nu';

const SST_REGIONS = [
  { name: 'Niño 1+2', value: '≥ +3.0 °C', color: '#f472b6' },
  { name: 'Niño 3', value: '≥ +3.0 °C', color: '#fbbf24' },
  { name: 'Niño 3.4', value: '≥ +2.6 °C', color: '#a78bfa' },
  { name: 'Niño 4', value: '+1.2 °C', color: '#34d399' },
] as const;

const PHASES: Record<Phase, { label: string; color: string }> = {
  ln: { label: 'La Niña', color: '#7dd3fc' },
  en: { label: 'El Niño', color: '#fb923c' },
  nu: { label: 'Neutral', color: '#cbd5e1' },
};

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

export default function AtlanticView() {
  const maximum = Math.max(...seasons.map((season) => season.h));
  const groups = (['ln', 'en', 'nu'] as const).map((phase) => {
    const rows = seasons.filter((season) => season.g === phase);
    const mean = rows.reduce((sum, season) => sum + season.h, 0) / rows.length;
    const majorMean = rows.reduce((sum, season) => sum + season.m, 0) / rows.length;
    return { phase, rows, mean, majorMean, median: median(rows.map((season) => season.h)) };
  });
  const totalHurricanes = seasons.reduce((sum, season) => sum + season.h, 0);
  const totalMajor = seasons.reduce((sum, season) => sum + season.m, 0);
  const sorted = [...seasons].sort((a, b) => b.y - a.y);

  return (
    <section className="card pad atl-view">
      <div className="atlhead">
        <div>
          <h2 className="h atl-title">Atlantic hurricane activity &amp; ENSO phases</h2>
          <p className="atlsub">
            El Niño, La Niña, neutral: how each Atlantic season actually ran. A hurricane has maximum
            sustained winds of at least 74 mph; major means Category 3 or higher. Counts are from
            NOAA/NHC HURDAT2, paired with the historical ENSO winter and peak-season phase.
          </p>
        </div>
        <span className="hint">2007–2025 · {seasons.length} seasons</span>
      </div>

      <div className="atlkpis">
        {groups.map(({ phase, rows, mean, majorMean, median: phaseMedian }) => (
          <div className="atlkpi" key={phase}>
            <span className="lab" style={{ color: PHASES[phase].color }}>{PHASES[phase].label} seasons</span>
            <b>{mean.toFixed(1)}</b>
            <span>avg hurricanes/season · {rows.length} seasons · median {phaseMedian} · {majorMean.toFixed(1)} major</span>
          </div>
        ))}
        <div className="atlkpi">
          <span className="lab" style={{ color: 'var(--acc)' }}>Record spread</span>
          <b>21 / 2</b>
          <span>Busiest 2021 (La Niña), quietest 2013 (neutral) · {totalHurricanes} hurricanes and {totalMajor} major across {seasons.length} seasons</span>
        </div>
      </div>

      <div className="chart" role="img" aria-label="Atlantic hurricanes by year and ENSO phase, 2007 through 2025">
        <div className="chartin">
          <div className="bars">
            {seasons.map((season) => (
              <div
                className="bcol"
                key={season.y}
                title={`${season.y} · ${season.ph} — ${season.h} hurricanes, ${season.m} major (Cat 3+)`}
                aria-label={`${season.y}, ${season.ph}: ${season.h} hurricanes, ${season.m} major`}
              >
                <span className="bval">{season.h}</span>
                <div className="bar2" style={{ height: `${(season.h / maximum) * 100}%`, background: PHASES[season.g as Phase].color }}>
                  <i style={{ height: `${(season.m / season.h) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="byr">{seasons.map((season) => <span key={season.y}>{season.y}</span>)}</div>
        </div>
      </div>

      <div className="atllegend">
        {(Object.entries(PHASES) as [Phase, (typeof PHASES)[Phase]][]).map(([phase, value]) => (
          <div className="lg" key={phase}><span className="sw" style={{ background: value.color }} />{value.label}</div>
        ))}
        <div className="lg"><span className="sw major-swatch" />Dark base = major hurricanes (Cat 3+)</div>
      </div>

      <section className="sst-strip card pad" aria-labelledby="sst-title">
        <h3 className="sst-title" id="sst-title">SEA SURFACE TEMPERATURE ANOMALY · NASA MUR · 26 NOV 2026</h3>
        <div className="sst-regions">
          {SST_REGIONS.map((region) => (
            <div className="sst-region" key={region.name}>
              <i style={{ background: region.color }} />
              <b>{region.name}</b>
              <span>{region.value}</span>
            </div>
          ))}
          <p className="sst-note">Area-weighted mean of the daily field · boxes with areas above +3 °C indicate a lower bound.</p>
        </div>
        <img
          className="sst-map"
          src="/assets/enso-sst-map.svg"
          width={1000}
          height={487}
          alt="NASA sea-surface temperature anomalies on an Equal Earth map, with Kenya and the Niño 3.4 region outlined"
        />
        <div className="sst-legend" aria-label="Sea-surface temperature anomaly scale">
          <i />
          <span>-3</span><span>-2</span><span>-1</span><span className="zero">0</span>
          <span>+1</span><span>+2</span><span>≥+3 °C</span>
        </div>
        <div className="sst-caption">
          <span><i className="kenya-key" />Kenya</span>
          <span><i className="nino-key" />Niño 3.4 box</span>
          <span>Equal Earth · true area</span>
        </div>
        <p className="sst-source">
          Sea-surface temperature anomaly for 26 November 2026 from NASA’s MUR (GHRSST L4) analysis, served by NASA GIBS; anomaly against the product’s own climatology. Colour scale is NASA’s published ramp and saturates at ±3 °C. Off the Kenyan coast (38–48 °E, 6 °S–4 °N) the western Indian Ocean is +1.2 °C above climatology — the warm-pool side of the same signal that loads the OND rains. Ocean only; land uses the country outlines.
        </p>
      </section>

      <h3 className="h atl-section-title">Annual breakdown, 2007–2025</h3>
      <div className="tablewrap">
        <table className="atl">
          <thead><tr><th>Year</th><th>ENSO phase (winter / peak season)</th><th>Total hurricanes</th><th>Major (Cat 3+)</th><th>Season intensity</th></tr></thead>
          <tbody>
            {sorted.map((season) => (
              <tr key={season.y}>
                <td className="num">{season.y}</td>
                <td><span className={`ph ${season.g}`}>{season.ph}</span></td>
                <td className="num">{season.h}</td>
                <td className="num">{season.m}</td>
                <td><span className="bar"><i style={{ width: `${(season.h / maximum) * 100}%`, background: PHASES[season.g as Phase].color }} /></span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="h atl-section-title">Key observations &amp; climate context</h3>
      <div className="ins">
        <div><b className="elnino-text">El Niño suppression</b><p>Strong El Niño years 2015 and 2009 produced just 4 and 3 hurricanes, respectively, as elevated Atlantic wind shear can inhibit storm development.</p></div>
        <div><b className="elnino-text">The 2023 outlier</b><p>Despite a rapidly strengthening El Niño, record-warm Atlantic sea-surface temperatures accompanied a hyperactive 20-hurricane season.</p></div>
        <div><b className="lanina-text">La Niña powerhouses</b><p>La Niña years included 21 hurricanes in 2021 and 14 each in 2020 and 2022. The 2022 season logged 9 major hurricanes, the most in this record.</p></div>
        <div><b className="benefit-text">The wider ENSO signal</b><p>ENSO affects weather patterns around the world. Compare the Atlantic record with Kenya’s historical impacts and the 2026 outlook in the mapper.</p></div>
      </div>
      <p className="hint atl-source">Read the averages with care: transition years are grouped by their dominant peak-season signal. Source: <a href="https://www.nhc.noaa.gov/data/" target="_blank" rel="noopener noreferrer">NOAA / NHC HURDAT2</a>.</p>
    </section>
  );
}
