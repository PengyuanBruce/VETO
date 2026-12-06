import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';
import { asset } from '../../lib/asset.js';

const tiles = [
  {
    src: '/assets/images/assembly-line.jpg',
    alt: 'Operators assembling commercial displays on the VETO production line',
    caption: '01 — Four assembly lines',
  },
  {
    src: '/assets/images/aging.jpg',
    alt: 'Display units powered on aging racks at the VETO factory',
    caption: '02 — Aging test racks',
  },
  {
    src: '/assets/images/qc-packaging.jpg',
    alt: 'Finished displays on racks beside export cartons before packing',
    caption: '03 — QC and export packing',
  },
  {
    src: '/assets/images/lcd-cutting.jpg',
    alt: 'LCD panel cutting machine used to size panels in house',
    caption: '04 — Panel cutting',
  },
  {
    src: '/assets/images/glue-dispenser.jpg',
    alt: 'Glue dispenser used for panel bonding at the VETO plant',
    caption: '05 — Panel bonding',
  },
  {
    src: '/assets/images/cap-testing.jpg',
    alt: 'Electrical parameter tester measuring voltage, current and power factor',
    caption: '06 — Electrical testing',
  },
];

export default function CapabilityBand() {
  return (
    <section className="section section--dark" data-component="capability-band">
      <div className="container">
        <div className="section-head">
          <div className="section-head__eyebrow">
            <span className="section-head__rule" aria-hidden="true" />
            <span className="label-caps">Manufacturing</span>
          </div>
          <h2 className="section-head__title headline-lg">
            Cutting, assembly and testing under one roof
          </h2>
          <span className="section-head__index data-sm">FILE 02</span>
        </div>

        <div className="split" style={{ marginBottom: 'var(--space-xl)' }}>
          <div className="split__body split__lead">
            <p className="body-lg" style={{ color: 'var(--color-on-dark-muted)' }}>
              Panels are cut and laminated on site, housings are cut and finished in the same
              building, and assemblies run through aging racks, hipot and withstand-voltage tests
              before packing. Ten-plus CAD designers and five QA/QC inspectors sit between the
              drawing and the container.
            </p>
          </div>
          <div className="split__aside">
            <Link className="btn btn--outline-dark" to="/capabilities">
              Manufacturing detail
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="cap-grid cap-grid--six">
          {tiles.map((tile, i) => (
            <Reveal key={tile.src} delay={i * 60} className="cap-tile">
              <img src={asset(tile.src)} alt={tile.alt} loading="lazy" />
              <p className="cap-tile__caption caption">{tile.caption}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


