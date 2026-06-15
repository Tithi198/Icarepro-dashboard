function buildPoints(values, width = 118, height = 46, pad = 4) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return values.map((value, index) => {
    const x = pad + (index * (width - pad * 2)) / (values.length - 1);
    const y = height - pad - ((value - min) / range) * (height - pad * 2);
    return `${x},${y}`;
  });
}

export default function Sparkline({ values = [] }) {
  const points = buildPoints(values);
  return (
    <svg width="118" height="46" viewBox="0 0 118 46" fill="none" className="mt-auto flex-shrink-0">
      <polyline points={points.join(' ')} stroke="#5a6cff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`${points[0]} ${points.join(' ')} ${points[points.length - 1]}`} stroke="none" fill="rgba(84,104,255,0.08)" />
    </svg>
  );
}
