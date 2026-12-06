import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { company, story } from '../../data/company.js';
import Reveal from '../common/Reveal.jsx';
import { asset } from '../../lib/asset.js';

const facts = [
  { value: company.facility, label: 'm² facility' },
  { value: company.employees, label: 'staff on site' },
  { value: '9', label: 'display series' },
  { value: company.newModelsPerYear, label: 'new models / year' },
];

export default function AboutSplit() {
  return (
    <section className="section section--white" data-component="about-split">
      <div className="container">
        <div className="split">
          <Reveal className="split__media">
            <img
              src={asset('/assets/images/cap-design.jpg')}
              alt="VETO engineer preparing a display housing drawing at a CAD workstation"
              loading="lazy"
            />
          </Reveal>
          <div className="split__body">
            <div className="section-head__eyebrow" style={{ color: 'var(--color-tertiary-ink)', marginBottom: 16 }}>
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">The manufacturer</span>
            </div>
            <h2 className="headline-lg">A display factory, not a trading desk.</h2>
            <div className="story" style={{ marginTop: 24 }}>
              <p className="body-lg muted">{story[0]}</p>
              <p className="muted">{story[2]}</p>
            </div>

            <div className="fact-list">
              {facts.map((fact) => (
                <div className="fact-list__item" key={fact.label}>
                  <div className="fact-list__value">{fact.value}</div>
                  <div className="fact-list__label">{fact.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24 }}>
              <Link className="text-link" to="/about">
                Read the company profile
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
