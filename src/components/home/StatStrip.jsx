import { stats } from '../../data/company.js';

export default function StatStrip() {
  return (
    <section className="stats" data-component="stat-strip" aria-label="Company figures">
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat) => (
            <div className="stats__cell" key={stat.label}>
              <div className="stats__value">{stat.value}</div>
              <div className="stats__label label-caps">{stat.label}</div>
              <div className="stats__note">{stat.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
