import Icon from './Icon';
import Sparkline from './Sparkline';

const toneMap = {
  red: '#ff4e6a',
  orange: '#ff7757',
  teal: '#17c4b2',
  sky: '#2094ff'
};

export default function StatCard({ item }) {
  return (
    <article className="card-soft stat-card">
      <div>
        <div className="stat-icon" style={{ background: toneMap[item.tone] }}>
          <Icon name={item.icon} size={18} strokeWidth={2.1} />
        </div>
        <p className="stat-title">{item.title}</p>
        <h3 className="stat-value">{item.value}</h3>
        <p className="stat-delta">{item.delta}</p>
      </div>
      <Sparkline values={item.trend} />
    </article>
  );
}
