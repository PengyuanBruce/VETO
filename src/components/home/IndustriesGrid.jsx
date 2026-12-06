import {
  Building2,
  GraduationCap,
  Hotel,
  MonitorPlay,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { industries } from '../../data/company.js';
import SectionHeading from '../common/SectionHeading.jsx';
import Reveal from '../common/Reveal.jsx';

const ICONS = [Store, MonitorPlay, Hotel, ShieldCheck, GraduationCap, Building2];

export default function IndustriesGrid() {
  return (
    <section className="section" data-component="industries-grid">
      <div className="container">
        <SectionHeading
          eyebrow="Applications"
          title="Where the displays actually go"
          index="FILE 05"
        />
        <div className="industries">
          {industries.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={item.name} delay={Math.min(i, 5) * 60} className="industry-tile">
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <span className="industry-tile__name">{item.name}</span>
                <span className="industry-tile__copy">{item.copy}</span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
