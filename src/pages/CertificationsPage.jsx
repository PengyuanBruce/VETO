import { audit, certifications } from '../data/company.js';
import CtaBand from '../components/common/CtaBand.jsx';
import Reveal from '../components/common/Reveal.jsx';

export default function CertificationsPage() {
  return (
    <div data-component="certifications-page">
      <section className="masthead masthead--paper">
        <div className="container">
          <p className="masthead__eyebrow label-caps">Certification</p>
          <h1 className="masthead__title">Compliance a buyer can check.</h1>
          <p className="masthead__lede">
            Seven marks are listed across the VETO product pages, Company Profile and store FAQ:
            ISO 9001 and ISO 14001 for the factory, CE, FCC, RoHS and CCC for the products, and
            CQC from the store certificates block. The storefront carries a TÜV Rheinland verified
            supplier badge following a supplier assessment and onsite check.
          </p>
          <div className="masthead__facts">
            <div className="masthead__fact">
              <strong>7</strong>
              certification marks
            </div>
            <div className="masthead__fact">
              <strong>TÜV</strong>
              onsite audited
            </div>
            <div className="masthead__fact">
              <strong>4,643 m²</strong>
              verified floorspace
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white" data-component="certification-cards">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">Certificates</span>
            </div>
            <h2 className="section-head__title headline-lg">What each mark covers</h2>
            <span className="section-head__index data-sm">FILE 01</span>
          </div>

          <div className="cert-grid">
            {certifications.map((cert, i) => (
              <Reveal key={cert.code} delay={i * 60} className="series-card">
                <div className="series-card__body" style={{ padding: 'var(--space-lg)' }}>
                  <span className="cert-row__code">{cert.code}</span>
                  <h3 className="series-card__name">{cert.name}</h3>
                  <p className="series-card__meta">{cert.scope}</p>
                  <div className="series-card__foot">
                    <span className="data-sm" style={{ color: 'var(--color-tertiary-ink)' }}>
                      {cert.status}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-component="audit-panel">
        <div className="container container--narrow">
          <div className="audit-panel">
            <div className="audit-panel__label label-caps">{audit.label}</div>
            <div className="audit-panel__body">
              <h2 className="headline-md">{audit.title}</h2>
              <p>{audit.copy}</p>
              <dl className="audit-panel__facts">
                {audit.facts.map((fact) => (
                  <div className="audit-panel__fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container container--narrow">
          <h2 className="headline-md">How certification applies to your order</h2>
          <p className="muted" style={{ marginTop: 16 }}>
            Certification scope follows the product family and the destination market. A display
            shipped to the European Union is documented against RoHS; domestic China orders are
            covered by CQC; the factory quality system is governed by ISO 9001. When a project needs
            a specific certificate copy for customs or tender submission, request it with the
            quotation so the matching documentation is prepared with the shipment.
          </p>
          <p className="muted" style={{ marginTop: 16 }}>
            Outdoor units are additionally specified at IP65 or IP66, as listed in the Company
            Profile. Ask for the exact ingress rating in writing when the display faces weather,
            because a standard indoor housing will not hold that seal.
          </p>
          <p className="muted" style={{ marginTop: 16 }}>
            Certificate copies are issued with the order documents rather than published on this
            site, because scope and validity dates change over time. The Alibaba storefront remains
            the authoritative record of what the factory currently holds.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Documentation"
        title="Need certificate copies for a tender?"
        copy="Send the market, product family and quantity. The team returns the matching certificate set together with the quotation."
        primaryLabel="Request documents"
        secondaryLabel="Manufacturing detail"
        secondaryTo="/capabilities"
      />
    </div>
  );
}


