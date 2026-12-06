import { whyVeto } from '../../data/company.js';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';

export default function WhyVeto() {
  return (
    <section className="section" data-component="why-veto">
      <div className="container">
        <SectionHeading
          eyebrow="Why buyers choose VETO"
          title="Four reasons the second order comes back"
          index="FILE 03"
        />
        <div className="why-grid">
          {whyVeto.map((item, i) => (
            <Reveal key={item.index} delay={Math.min(i, 5) * 60} className="why-item">
              <span className="why-item__index">{item.index}</span>
              <h3 className="why-item__title">{item.title}</h3>
              <p className="why-item__copy">{item.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
