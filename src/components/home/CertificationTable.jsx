import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { certifications } from '../../data/company.js';
import SectionHeading from '../common/SectionHeading.jsx';

export default function CertificationTable() {
  return (
    <section className="section section--white" data-component="certification-table">
      <div className="container">
        <SectionHeading
          eyebrow="Certification"
          title="Certified, and audited on site"
          index="FILE 04"
        />

        <div className="cert-table">
          {certifications.slice(0, 5).map((cert) => (
            <div className="cert-row" key={cert.code}>
              <span className="cert-row__code">{cert.code}</span>
              <span className="cert-row__name">{cert.name}</span>
              <span className="cert-row__scope">{cert.scope}</span>
              <span className="cert-row__status">{cert.status}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 32,
          }}
        >
          <p className="muted" style={{ maxWidth: '58ch' }}>
            Seven marks are listed across the product pages, Company Profile and store FAQ, plus
            IP65 / IP66 housings for outdoor units. The storefront is a TÜV Rheinland verified
            supplier, with supplier assessment and onsite check completed.
          </p>
          <Link className="text-link" to="/certifications">
            Certification detail
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

