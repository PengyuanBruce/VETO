import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { series } from '../../data/catalog.js';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';
import { asset } from '../../lib/asset.js';

export default function SeriesGrid({ limit = 8 }) {
  const items = series.filter((item) => item.slug !== 'other').slice(0, limit);

  return (
    <section className="section" id="series" data-component="series-grid">
      <div className="container">
        <SectionHeading eyebrow="Product groups" title="Nine display series, built on one production floor" index="01 — 09" />

        <p className="section-intro">
          Every group below is quoted with the same engineering team and the same test bench. Sizes,
          brightness and housings are customised per project, from 5 to 100 inch.
        </p>

        <div className="series-grid">
          {items.map((item, i) => (
            <Reveal key={item.slug} delay={Math.min(i, 5) * 60}>
              <Link className="series-card" to={`/products?group=${item.slug}`}>
                <div className="series-card__media">
                  <img src={asset(item.image)} alt={`${item.name} — VETO product series`} loading="lazy" />
                </div>
                <div className="series-card__body">
                  <span className="series-card__index">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="series-card__name">{item.name}</h3>
                  <p className="series-card__meta">{item.blurb}</p>
                  <div className="series-card__foot">
                    <span className="series-card__link">
                      View products
                      <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="series-card__count">{item.count} SKUs</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div style={{ marginTop: 'var(--space-lg)' }}>
          <Link className="text-link" to="/products">
            All 397 products in the catalogue
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
