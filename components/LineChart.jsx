import { useMemo, useState } from 'react';

const width = 600;
const height = 230;
const padding = { top: 18, right: 18, bottom: 34, left: 36 };

function catmullRomPath(points) {
  if (points.length < 2) return '';
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    path += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return path;
}

export default function LineChart({ data }) {
  const [active, setActive] = useState(null);

  const chart = useMemo(() => {
    const max = Math.max(...data.flatMap((item) => [item.newPatients, item.oldPatients]), 50);
    const yMax = Math.ceil(max / 10) * 10;
    const innerWidth = width - padding.left - padding.right;
    const innerHeight = height - padding.top - padding.bottom;

    const pointFor = (item, index, key) => ({
      x: padding.left + (index * innerWidth) / (data.length - 1),
      y: padding.top + innerHeight - (item[key] / yMax) * innerHeight,
      value: item[key],
      day: item.day,
      index
    });

    const newPoints = data.map((item, index) => pointFor(item, index, 'newPatients'));
    const oldPoints = data.map((item, index) => pointFor(item, index, 'oldPatients'));
    const yTicks = Array.from({ length: 6 }, (_, index) => ({
      value: (yMax / 5) * index,
      y: padding.top + innerHeight - (index * innerHeight) / 5
    }));

    return { newPoints, oldPoints, yTicks, yMax, innerHeight };
  }, [data]);

  const activePoint = active !== null ? chart.newPoints[active] : null;
  const activeOldPoint = active !== null ? chart.oldPoints[active] : null;

  return (
    <div className="chart-frame">
      <svg className="chart-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Hospital survey line chart">
        {chart.yTicks.map((tick) => (
          <g key={tick.value}>
            <line className="chart-grid-line" x1={padding.left} x2={width - padding.right} y1={tick.y} y2={tick.y} />
            <text className="chart-axis-text" x="8" y={tick.y + 4}>{String(Math.round(tick.value)).padStart(2, '0')}</text>
          </g>
        ))}

        {data.map((item, index) => {
          const x = chart.newPoints[index].x;
          return (
            <text key={item.day} className="chart-axis-text" x={x} y={height - 10} textAnchor="middle">
              {item.day}
            </text>
          );
        })}

        <path d={catmullRomPath(chart.oldPoints)} fill="none" stroke="#ff4e6a" strokeWidth="3" strokeLinecap="round" />
        <path d={catmullRomPath(chart.newPoints)} fill="none" stroke="#6574ff" strokeWidth="3" strokeLinecap="round" />

        {chart.newPoints.map((point) => (
          <g key={point.day} onMouseEnter={() => setActive(point.index)} onMouseLeave={() => setActive(null)}>
            <line x1={point.x} x2={point.x} y1={padding.top} y2={height - padding.bottom} stroke="transparent" strokeWidth="28" />
            {active === point.index && (
              <>
                <line x1={point.x} x2={point.x} y1={padding.top} y2={height - padding.bottom} stroke="#d8def0" strokeDasharray="4 4" />
                <circle cx={point.x} cy={point.y} r="5" fill="#6574ff" stroke="#fff" strokeWidth="3" />
                <circle cx={activeOldPoint.x} cy={activeOldPoint.y} r="5" fill="#ff4e6a" stroke="#fff" strokeWidth="3" />
              </>
            )}
          </g>
        ))}
      </svg>

      {activePoint && (
        <div
          className="tooltip-card"
          style={{
            left: `${(activePoint.x / width) * 100}%`,
            top: `${(Math.min(activePoint.y, activeOldPoint.y) / height) * 100}%`
          }}
        >
          <div className="fw-bold text-dark small mb-1">{activePoint.day}</div>
          <div className="d-flex align-items-center justify-content-between gap-3 small">
            <span><span className="legend-dot" style={{ background: '#6574ff' }} />New Patients</span>
            <strong>{activePoint.value}</strong>
          </div>
          <div className="d-flex align-items-center justify-content-between gap-3 small">
            <span><span className="legend-dot" style={{ background: '#ff4e6a' }} />Old Patients</span>
            <strong>{activeOldPoint.value}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
