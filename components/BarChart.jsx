import { useMemo, useState } from 'react';

const width = 600;
const height = 230;
const padding = { top: 18, right: 18, bottom: 34, left: 36 };
const keys = [
  { key: 'cold', label: 'Colds and Flu', color: '#1f5dff' },
  { key: 'allergies', label: 'Allergies', color: '#6d73ff' },
  { key: 'headache', label: 'Headaches', color: '#c7c3ff' }
];

export default function BarChart({ data }) {
  const [active, setActive] = useState(null);

  const chart = useMemo(() => {
    const totals = data.map((item) => keys.reduce((sum, entry) => sum + item[entry.key], 0));
    const max = Math.max(...totals, 55);
    const yMax = Math.ceil(max / 10) * 10;
    const innerWidth = width - padding.left - padding.right;
    const innerHeight = height - padding.top - padding.bottom;
    const slot = innerWidth / data.length;
    const barWidth = Math.min(34, slot * 0.46);
    const yTicks = Array.from({ length: 6 }, (_, index) => ({
      value: (yMax / 5) * index,
      y: padding.top + innerHeight - (index * innerHeight) / 5
    }));

    return { yMax, innerWidth, innerHeight, slot, barWidth, yTicks };
  }, [data]);

  const scaleY = (value) => (value / chart.yMax) * chart.innerHeight;
  const activeItem = active !== null ? data[active] : null;

  return (
    <div className="chart-frame">
      <svg className="chart-svg" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Common diseases stacked bar chart">
        {chart.yTicks.map((tick) => (
          <g key={tick.value}>
            <line className="chart-grid-line" x1={padding.left} x2={width - padding.right} y1={tick.y} y2={tick.y} />
            <text className="chart-axis-text" x="8" y={tick.y + 4}>{String(Math.round(tick.value)).padStart(2, '0')}</text>
          </g>
        ))}

        {data.map((item, index) => {
          const x = padding.left + chart.slot * index + chart.slot / 2 - chart.barWidth / 2;
          let stackY = height - padding.bottom;
          return (
            <g key={item.day} onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}>
              <rect x={x - 12} y={padding.top} width={chart.barWidth + 24} height={height - padding.bottom - padding.top} fill="transparent" />
              {keys.map((entry, keyIndex) => {
                const segmentHeight = scaleY(item[entry.key]);
                stackY -= segmentHeight;
                return (
                  <rect
                    key={entry.key}
                    x={x}
                    y={stackY}
                    width={chart.barWidth}
                    height={segmentHeight}
                    fill={entry.color}
                    rx={keyIndex === keys.length - 1 ? 7 : 0}
                    opacity={active === null || active === index ? 1 : 0.45}
                  />
                );
              })}
              <text className="chart-axis-text" x={x + chart.barWidth / 2} y={height - 10} textAnchor="middle">
                {item.day}
              </text>
            </g>
          );
        })}
      </svg>

      {activeItem && (
        <div
          className="tooltip-card"
          style={{
            left: `${((padding.left + chart.slot * active + chart.slot / 2) / width) * 100}%`,
            top: '42%'
          }}
        >
          <div className="fw-bold text-dark small mb-1">{activeItem.day}</div>
          {keys.map((entry) => (
            <div key={entry.key} className="d-flex align-items-center justify-content-between gap-3 small">
              <span><span className="legend-dot" style={{ background: entry.color }} />{entry.label}</span>
              <strong>{activeItem[entry.key]}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
