import { ArrowUpRight } from 'lucide-react';
import {
  chatUrl,
  company,
  contactSupplierUrl,
  factTable,
  inquiryChecklist,
} from '../data/company.js';

export default function ContactPage() {
  return (
    <div data-component="contact-page">
      <section className="masthead masthead--paper">
        <div className="container">
          <p className="masthead__eyebrow label-caps">Inquiry</p>
          <h1 className="masthead__title">Talk to the factory, not a form.</h1>
          <p className="masthead__lede">
            VETO handles every quotation through the Alibaba International Station store, so prices,
            specifications and messages stay in one auditable thread. Open the storefront to contact
            the supplier directly.
          </p>
        </div>
      </section>

      <section className="section section--white" data-component="inquiry-layout">
        <div className="container">
          <div className="contact-split">
            <div className="contact-guide">
              <h2 className="headline-md">What to include in your inquiry</h2>
              <p className="muted" style={{ marginTop: 16 }}>
                A complete first message usually cuts one round of questions. The five points below
                are what the sales engineers ask for before quoting a display project.
              </p>

              <ol className="checklist" style={{ counterReset: 'item' }}>
                {inquiryChecklist.map((item, i) => (
                  <li key={item}>
                    <span className="data-sm" style={{ color: 'var(--color-tertiary-ink)', minWidth: 24 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              <h2 className="headline-md" style={{ marginTop: 48 }}>
                Company facts
              </h2>
              <div className="facts-table">
                {factTable.map((fact) => (
                  <div className="facts-table__row" key={fact.label}>
                    <span className="facts-table__label">{fact.label}</span>
                    <span className="facts-table__value">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="inquiry-panel" data-component="alibaba-panel">
              <p className="inquiry-panel__label label-caps">Inquiry channel</p>
              <h2>Alibaba International Station</h2>
              <p>
                All quotation requests are handled through the VETO store, where the 397-product
                catalogue, verified company profile and message history live.
              </p>

              <div className="inquiry-panel__actions">
                <a
                  className="btn btn--primary"
                  href={contactSupplierUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact supplier
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  className="btn btn--outline-dark"
                  href={chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open store &amp; chat
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>

              <p className="inquiry-panel__note">
                The store opens in a new tab. Average response recorded on the platform: {company.responseTime}. Location
                shown on the store: {company.region}.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">Before you write</span>
            </div>
            <h2 className="section-head__title headline-lg">
              Three details that speed up a quotation
            </h2>
            <span className="section-head__index data-sm">FILE 01</span>
          </div>
          <div className="why-grid">
            <div className="why-item">
              <span className="why-item__index">01</span>
              <h3 className="why-item__title">Where it will be installed</h3>
              <p className="why-item__copy" style={{ color: 'var(--color-on-dark-muted)' }}>
                Indoor wall, shop window, roadside or ceiling. Brightness and IP rating depend on it.
              </p>
            </div>
            <div className="why-item">
              <span className="why-item__index">02</span>
              <h3 className="why-item__title">How many, and when</h3>
              <p className="why-item__copy" style={{ color: 'var(--color-on-dark-muted)' }}>
                Sample quantity, first batch and repeat schedule determine the production slot.
              </p>
            </div>
            <div className="why-item">
              <span className="why-item__index">03</span>
              <h3 className="why-item__title">What the software needs</h3>
              <p className="why-item__copy" style={{ color: 'var(--color-on-dark-muted)' }}>
                CMS platform, Android version, HDMI inputs or touch — specified before the board is chosen.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
