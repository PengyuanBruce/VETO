import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  company,
  factTable,
  story,
  storeUrl,
  stats,
} from '../data/company.js';
import CtaBand from '../components/common/CtaBand.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { asset } from '../lib/asset.js';

export default function AboutPage() {
  return (
    <div data-component="about-page">
      <section className="masthead">
        <div className="container">
          <p className="masthead__eyebrow label-caps">Company</p>
          <h1 className="masthead__title">
            Building commercial displays in Guangdong since 2012.
          </h1>
          <p className="masthead__lede">
            VETO designs, assembles and tests commercial LCD displays for overseas B2B buyers:
            retailers, distributors, integrators and project procurement teams. Headquartered in
            Shenzhen with 100+ staff, four production lines and exports to over 80 countries.
          </p>
          <div className="masthead__facts">
            <div className="masthead__fact">
              <strong>{company.founded}</strong>
              founded
            </div>
            <div className="masthead__fact">
              <strong>{company.facility} m²</strong>
              facility
            </div>
            <div className="masthead__fact">
              <strong>{company.employees}</strong>
              employees
            </div>
            <div className="masthead__fact">
              <strong>{company.yearsExporting} yrs</strong>
              export experience
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="split">
            <Reveal className="split__media">
              <img
                src={asset('/assets/images/front-desk.jpg')}
                alt="VETO reception desk with the company nameplate and product displays"
                loading="lazy"
              />
            </Reveal>
            <div className="split__body">
              <h2 className="headline-lg">Production, sales and service in one operation.</h2>
              <div className="story" style={{ marginTop: 24 }}>
                {story.map((paragraph) => (
                  <p className="muted" key={paragraph.slice(0, 32)}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" data-component="plant-gallery">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">The plant</span>
            </div>
            <h2 className="section-head__title headline-lg">4,643 m² in Guangdong</h2>
            <span className="section-head__index data-sm">FILE 02</span>
          </div>
        </div>
        <div className="container">
          <div className="cap-grid">
            <Reveal className="cap-tile">
              <img
                src={asset('/assets/images/assembly-line.jpg')}
                alt="Operators assembling commercial displays on the VETO production line"
                loading="lazy"
              />
              <p className="cap-tile__caption caption">Assembly — four production lines</p>
            </Reveal>
            <Reveal className="cap-tile">
              <img
                src={asset('/assets/images/aging.jpg')}
                alt="Display units powered on aging racks at the VETO factory"
                loading="lazy"
              />
              <p className="cap-tile__caption caption">Aging — every unit runs before packing</p>
            </Reveal>
            <Reveal className="cap-tile">
              <img
                src={asset('/assets/images/qc-packaging.jpg')}
                alt="Finished displays on racks beside export cartons"
                loading="lazy"
              />
              <p className="cap-tile__caption caption">Packing — export cartons and pallets</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section" data-component="company-facts">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">Company facts</span>
            </div>
            <h2 className="section-head__title headline-lg">The record, as published</h2>
            <span className="section-head__index data-sm">FILE 01</span>
          </div>

          <div className="split" style={{ alignItems: 'start' }}>
            <div className="split__lead">
              <div className="facts-table">
                {factTable.map((fact) => (
                  <div className="facts-table__row" key={fact.label}>
                    <span className="facts-table__label">{fact.label}</span>
                    <span className="facts-table__value">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="split__aside">
              <div className="facts-table" style={{ marginTop: 0 }}>
                {stats.map((stat) => (
                  <div className="facts-table__row" key={stat.label} style={{ gridTemplateColumns: '1fr' }}>
                    <span className="facts-table__value" style={{ fontSize: 26 }}>
                      {stat.value}
                    </span>
                    <span className="facts-table__label">{stat.label}</span>
                  </div>
                ))}
              </div>
              <a
                className="btn btn--outline"
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: 24, width: '100%', justifyContent: 'space-between' }}
              >
                Verify on Alibaba
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" data-component="export-markets">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">Export</span>
            </div>
            <h2 className="section-head__title headline-lg">
              Five major markets, fourteen years of shipping
            </h2>
            <span className="section-head__index data-sm">FILE 02</span>
          </div>
          <p className="section-intro">
            Displays ship to over 80 countries. The main markets are North America, the Middle East,
            Southeast Asia, Western Europe and Africa, with regular buyers in the United States,
            United Kingdom, France, Germany, Italy, the UAE, Australia, Malaysia and the Philippines.
          </p>
          <div className="market-band">
            {company.markets.map((market) => (
              <span className="market-chip" key={market}>
                {market}
              </span>
            ))}
          </div>
          <div className="market-band" style={{ marginTop: 16 }}>
            {company.marketsAlso.map((market) => (
              <span className="caption" key={market} style={{ color: 'var(--color-on-dark-subtle)' }}>
                {market}
              </span>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link className="btn btn--outline-dark" to="/capabilities">
              How the factory works
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Company profile"
        title="Ask for the factory profile, drawings and pricing."
        copy="The Alibaba storefront carries the verified company profile, production capability report and the live price for every model."
        primaryLabel="Open company profile"
        primaryHref="https://veto.en.alibaba.com/company_profile.html"
        secondaryLabel="Browse products"
        secondaryTo="/products"
      />
    </div>
  );
}






