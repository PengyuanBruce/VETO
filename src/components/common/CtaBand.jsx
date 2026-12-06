import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { storeUrl } from '../../data/company.js';

/**
 * Inquiry band shown once per page, immediately before the footer.
 */
export default function CtaBand({
  title = 'Send your specification. Get a factory quotation.',
  copy = 'Share the size, brightness, quantity and destination market. Quotations and drawings are handled through the VETO Alibaba store, where the full 397-product catalogue lives.',
  primaryLabel = 'Request a quote',
  primaryHref = storeUrl,
  secondaryLabel = 'Browse the catalogue',
  secondaryTo = '/products',
  eyebrow = 'Next step',
}) {
  return (
    <section className="cta-band" data-component="cta-band">
      <div className="container">
        <div className="cta-band__rule" aria-hidden="true" />
        <div className="cta-band__inner">
          <div className="cta-band__title">
            <span className="label-caps" style={{ display: 'block', marginBottom: 16, color: 'var(--color-tertiary-bright)' }}>
              {eyebrow}
            </span>
            {title}
          </div>
          <div className="cta-band__side">
            <p>{copy}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
              <a className="btn btn--primary" href={primaryHref} target="_blank" rel="noopener noreferrer">
                {primaryLabel}
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <Link className="btn btn--outline-dark" to={secondaryTo}>
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
