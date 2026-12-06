import { Check } from 'lucide-react';
import {
  capabilityRows,
  processSteps,
  qcChecklist,
  company,
} from '../data/company.js';
import CtaBand from '../components/common/CtaBand.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { asset } from '../lib/asset.js';

const workshopImages = [
  {
    src: '/assets/images/assembly-line.jpg',
    alt: 'Operators assembling commercial displays on the VETO production line',
    caption: 'Assembly — four lines, 100+ staff',
  },
  {
    src: '/assets/images/lcd-cutting.jpg',
    alt: 'LCD panel cutting machine sizing bare panels',
    caption: 'Panel cutting — sized to order',
  },
  {
    src: '/assets/images/film-application.jpg',
    alt: 'Film laminating machine applying optical film to a panel',
    caption: 'Laminating — optical film application',
  },
  {
    src: '/assets/images/glue-dispenser.jpg',
    alt: 'Glue dispenser bonding a display module',
    caption: 'Bonding — glue dispenser',
  },
  {
    src: '/assets/images/aging.jpg',
    alt: 'Display units running on aging racks',
    caption: 'Aging — racks under power',
  },
  {
    src: '/assets/images/qc-packaging.jpg',
    alt: 'Finished displays beside export cartons before packing',
    caption: 'QC — inspection and export packing',
  },
];

export default function CapabilitiesPage() {
  return (
    <div data-component="capabilities-page">
      <section className="masthead">
        <div className="container">
          <p className="masthead__eyebrow label-caps">Manufacturing</p>
          <h1 className="masthead__title">From drawing to container, on one floor.</h1>
          <p className="masthead__lede">
            {company.facility} m² of production space, {company.productionLines} lines,{' '}
            {company.engineers} R&amp;D engineers and {company.qcInspectors} QA/QC inspectors. The
            process below is what a VETO order actually passes through.
          </p>
          <div className="masthead__facts">
            <div className="masthead__fact">
              <strong>{company.productionLines}</strong>
              production lines
            </div>
            <div className="masthead__fact">
              <strong>{company.engineers}</strong>
              R&amp;D engineers
            </div>
            <div className="masthead__fact">
              <strong>{company.qcInspectors}</strong>
              QA/QC inspectors
            </div>
            <div className="masthead__fact">
              <strong>{company.newModelsPerYear}</strong>
              new models / year
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white" data-component="capability-matrix">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">Capability matrix</span>
            </div>
            <h2 className="section-head__title headline-lg">What happens at each stage</h2>
            <span className="section-head__index data-sm">FILE 01</span>
          </div>

          <table className="spec-table">
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">Equipment / team</th>
                <th scope="col">What is checked</th>
              </tr>
            </thead>
            <tbody>
              {capabilityRows.map((row) => (
                <tr key={row.stage}>
                  <td>{row.stage}</td>
                  <td>{row.equipment}</td>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section section--dark" data-component="workshop-gallery">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">Workshop</span>
            </div>
            <h2 className="section-head__title headline-lg">
              The floor, photographed as it runs
            </h2>
            <span className="section-head__index data-sm">FILE 02</span>
          </div>
        </div>
        <div className="container">
          <div className="cap-grid cap-grid--six">
            {workshopImages.map((image, i) => (
              <Reveal key={image.src} delay={i * 60} className="cap-tile">
                <img src={asset(image.src)} alt={image.alt} loading="lazy" />
                <p className="cap-tile__caption caption">{image.caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-component="process-steps">
        <div className="container">
          <div className="section-head">
            <div className="section-head__eyebrow">
              <span className="section-head__rule" aria-hidden="true" />
              <span className="label-caps">Order process</span>
            </div>
            <h2 className="section-head__title headline-lg">Six steps from enquiry to dispatch</h2>
            <span className="section-head__index data-sm">FILE 03</span>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <div className="process-step" key={step.index}>
                <span className="process-step__index">{step.index}</span>
                <h3 className="process-step__name">{step.name}</h3>
                <p className="process-step__copy">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" data-component="quality-control">
        <div className="container">
          <div className="qc-split">
            <Reveal className="qc-split__media">
              <img
                src={asset('/assets/images/cap-testing.jpg')}
                alt="Power meter reading voltage, current, wattage and power factor during final testing"
                loading="lazy"
              />
            </Reveal>
            <div className="qc-split__body">
              <h2 className="headline-lg">Quality control before the carton closes</h2>
              <p className="muted" style={{ marginTop: 16 }}>
                Five QA/QC inspectors cover incoming parts, in-line assembly and final inspection.
                Electrical parameters are measured on every unit rather than sampled, and the store
                record shows 100% on-time dispatch with a 0.7% dispute rate.
              </p>
              <ul className="checklist">
                {qcChecklist.map((item) => (
                  <li key={item}>
                    <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Capability"
        title="Send a drawing. Get a manufacturability answer."
        copy="Share the housing concept, panel specification and quantity. The engineering team confirms what can be built, and at what price, through the Alibaba store."
        primaryLabel="Contact the factory"
        secondaryLabel="View certifications"
        secondaryTo="/certifications"
      />
    </div>
  );
}


