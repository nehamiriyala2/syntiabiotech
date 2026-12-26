// The wash performance chart of slide 13, redrawn. Bar lengths are measured from the chart image
// (the presentation holds it as a picture, without the data), so no figures are printed on the bars.
const STAINS: [string, number, number][] = [
  ['Tea', 50, 69], ['Coffee', 67, 83], ['Chocolate', 65, 97], ['Ketchup', 55, 97], ['Sambar', 40, 73],
  ['Curry', 40, 60], ['Soil', 65, 91], ['Grease', 45, 92], ['Oil', 41, 100],
];

export default function Chart() {
  return (
    <figure className="chart" data-gsap>
      <figcaption>
        <b>Wash performance efficiency (%)</b>
        <span className="chart-key"><i className="water" />Tap water <i className="ours" />Our product</span>
      </figcaption>
      <ul>
        {STAINS.map(([stain, water, ours]) => (
          <li key={stain}>
            <span className="chart-name">{stain} stain</span>
            <span className="chart-bars" role="img" aria-label={`${stain} stain: our product scores higher than tap water`}>
              <i className="water" style={{ width: `${water}%` }} />
              <i className="ours" style={{ width: `${ours}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <div className="chart-axis" aria-hidden="true">{[0, 20, 40, 60, 80, 100].map((n) => <span key={n}>{n}</span>)}</div>
      <p className="chart-src"><a href="/images/ppt/wash-chart.webp">View the original chart, with error bars</a></p>
    </figure>
  );
}
