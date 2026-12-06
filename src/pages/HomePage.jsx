import HeroCarousel from '../components/hero/HeroCarousel.jsx';
import StatStrip from '../components/home/StatStrip.jsx';
import SeriesGrid from '../components/home/SeriesGrid.jsx';
import AboutSplit from '../components/home/AboutSplit.jsx';
import CapabilityBand from '../components/home/CapabilityBand.jsx';
import WhyVeto from '../components/home/WhyVeto.jsx';
import CertificationTable from '../components/home/CertificationTable.jsx';
import IndustriesGrid from '../components/home/IndustriesGrid.jsx';
import CtaBand from '../components/common/CtaBand.jsx';

export default function HomePage() {
  return (
    <div data-component="home-page">
      <HeroCarousel />
      <StatStrip />
      <SeriesGrid />
      <AboutSplit />
      <CapabilityBand />
      <WhyVeto />
      <CertificationTable />
      <IndustriesGrid />
      <CtaBand
        eyebrow="Quotation"
        title="Quote a full project, not one screen."
        copy="Send the sizes, brightness, quantities and itinerary. The factory replies with panel specifications, drawings and price for the whole order."
        primaryLabel="Open the Alibaba store"
        secondaryLabel="See the catalogue"
        secondaryTo="/products"
      />
    </div>
  );
}
