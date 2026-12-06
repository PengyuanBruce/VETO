// Company facts transcribed from the VETO Alibaba storefront and the supplier's
// product detail pages (Company Profile block, capability report, PDP attributes),
// collected 2026-12-05. Figures keep the platform's own wording; nothing is estimated.

export const storeUrl = 'https://veto.en.alibaba.com/';
export const supplierUrl = 'https://veto.en.alibaba.com/company_profile.html';
export const contactSupplierUrl = 'https://veto.en.alibaba.com/company_profile.html';
export const chatUrl = 'https://veto.en.alibaba.com/';

export const company = {
  brand: 'VETO',
  legalName: 'Shenzhen Veto Technology Co., Ltd.',
  businessType: 'Brand holder (registered trademark)',
  founded: 2012,
  hq: 'Shenzhen, Guangdong, China',
  facility: '4,643',
  employees: '100+',
  workers: '60+',
  productionLines: '4',
  engineers: '7',
  designers: '10+',
  newModelsPerYear: '80',
  qcInspectors: '5',
  patents: '1',
  exportValue: 'US$ 5.49M',
  outputValue: 'US$ 10M – 50M',
  yearsExporting: '14',
  countries: '80+',
  productRange: '5 – 107 in',
  industryRank: '#15',
  rating: '4.9 / 5',
  ratingCount: '29',
  onTimeDispatch: '100%',
  reorderRate: '20.3%',
  disputeRate: '0.7%',
  responseTime: '3 h',
  markets: ['North America', 'Middle East', 'Southeast Asia', 'Western Europe', 'Africa'],
  marketsAlso: ['United States', 'United Kingdom', 'France', 'Germany', 'Italy', 'UAE', 'Australia', 'Malaysia', 'Philippines'],
};

export const stats = [
  { value: '2012', label: 'Founded', note: 'Manufacturing since inception' },
  { value: '4,643', label: 'm² facility', note: 'TÜV Rheinland verified' },
  { value: '100+', label: 'Team on site', note: '60+ experienced workers' },
  { value: '397', label: 'Products listed', note: 'Live catalogue, Dec 2026' },
  { value: '80+', label: 'Export countries', note: 'Five major markets' },
];

export const heroSlides = [
  {
    id: 'capability',
    eyebrow: 'Manufacturing since 2012',
    title: 'Commercial displays built to survive the field.',
    copy:
      'A 4,643 m² plant in Guangdong, four production lines and 100+ staff building LCD signage from 5 to 107 inch — panel cutting, assembly, aging and testing in one place.',
    primary: { label: 'Explore product series', to: '/products' },
    secondary: { label: 'Request a quote on Alibaba', href: storeUrl },
    image: '/assets/images/assembly-line.jpg',
    imageAlt: 'VETO assembly line with operators building commercial displays',
  },
  {
    id: 'series',
    eyebrow: 'Product series',
    title: 'Nine series. One factory. One quotation.',
    copy:
      'Indoor signage, stretched bars, window displays, outdoor totems, portable smart TVs, video walls, posters and kiosks — specified, customised and shipped from the same floor.',
    primary: { label: 'Browse 397 products', to: '/products' },
    secondary: { label: 'See the series', to: '/capabilities' },
    image: '/assets/images/qc-packaging.jpg',
    imageAlt: 'Finished VETO displays on racks beside export cartons in the factory',
    plates: [
      { src: '/assets/images/hero-plate-portable-smart-tv.jpg', alt: 'VETO rechargeable portable smart TV' },
      { src: '/assets/images/hero-plate-stretched-bar.jpg', alt: 'VETO ultra-wide stretched bar LCD display' },
      { src: '/assets/images/hero-plate-window-display.jpg', alt: 'VETO semi-outdoor window facing display' },
      { src: '/assets/images/hero-plate-outdoor-digital-signage.jpg', alt: 'VETO IP65 outdoor digital poster' },
      { src: '/assets/images/hero-plate-video-wall.jpg', alt: 'VETO LCD video wall panel' },
      { src: '/assets/images/hero-plate-kiosk-interactive.jpg', alt: 'VETO wireless Android portable display' },
    ],
  },
  {
    id: 'certification',
    eyebrow: 'Certification & audit',
    title: 'ISO 9001, CE, FCC, RoHS and CCC — audited on site.',
    copy:
      'The factory runs an ISO 9001 system and units carry CE, FCC, RoHS and CCC certification, with IP65 and IP66 housings for outdoor work. Supplier assessment and onsite check completed by TÜV Rheinland.',
    primary: { label: 'View certifications', to: '/certifications' },
    secondary: { label: 'Talk to us on Alibaba', href: storeUrl },
    image: '/assets/images/aging.jpg',
    imageAlt: 'VETO display units running on aging test racks before inspection',
  },
];

export const whyVeto = [
  {
    index: '01',
    title: 'One plant, nine series',
    copy:
      'Signage, bars, totems, video walls and portable screens share the same engineering team, so a mixed project is quoted and built together.',
  },
  {
    index: '02',
    title: 'Custom from 5 to 107 inch',
    copy:
      'Panels are cut, laminated and assembled in house, so size, brightness, interface and housing are adapted per project rather than picked from a list.',
  },
  {
    index: '03',
    title: 'Ten-plus designers behind the drawing',
    copy:
      'Ten-plus CAD designers and structural engineers turn a sketch into production drawings; the platform records a 3-hour average response time.',
  },
  {
    index: '04',
    title: 'Aging and safety tests before packing',
    copy:
      'Units run on aging racks, then pass hipot, withstand-voltage and resistance tests. The store records 100% on-time dispatch and a 20.3% reorder rate.',
  },
];

export const certifications = [
  {
    code: 'ISO 9001',
    name: 'Quality management system',
    scope: 'Factory quality system covering design, production and service of commercial LCD displays.',
    status: 'Company Profile',
  },
  {
    code: 'ISO 14001',
    name: 'Environmental management',
    scope: 'Environmental management system, listed in the store FAQ alongside ISO 9001.',
    status: 'Store FAQ',
  },
  {
    code: 'CE',
    name: 'European conformity',
    scope: 'Product certification declared for display units shipped to European markets.',
    status: 'Product attribute',
  },
  {
    code: 'FCC',
    name: 'US electromagnetic compliance',
    scope: 'Declared for units shipped to the United States.',
    status: 'Product attribute',
  },
  {
    code: 'RoHS',
    name: 'Restricted hazardous substances',
    scope: 'Restricted substance limits for electronics, carried as a product badge on the store.',
    status: 'Product attribute',
  },
  {
    code: 'CCC',
    name: 'China compulsory certification',
    scope: 'Compulsory certification for the domestic China market, badged on product pages.',
    status: 'Product attribute',
  },
  {
    code: 'CQC',
    name: 'China Quality Certification',
    scope: 'Quality certification listed in the store certificates block.',
    status: 'Store block',
  },
];

export const audit = {
  label: 'On-site audit',
  title: 'Supplier assessment and onsite check by TÜV Rheinland',
  copy:
    'The storefront carries a TÜV Rheinland verified supplier badge. The assessment covered the production site, floorspace, production lines and the quality system rather than documents alone. The verified total floorspace recorded on the audit is 4,643 m², with four production lines.',
  facts: [
    { label: 'Auditor', value: 'TÜV Rheinland' },
    { label: 'Assessment', value: 'Supplier assessment' },
    { label: 'Onsite check', value: 'Completed' },
    { label: 'Verified floorspace', value: '4,643 m² · 4 lines' },
  ],
};

export const capabilityRows = [
  {
    stage: 'Design & drawings',
    equipment: 'CAD workstations · 10+ designers',
    detail: 'Housing, mounting and interface drawings issued for approval before production.',
  },
  {
    stage: 'Panel processing',
    equipment: 'LCD screen cutting machine · film laminating machine',
    detail: 'Bare panels cut to the ordered size and laminated before module assembly.',
  },
  {
    stage: 'Housing fabrication',
    equipment: 'Laser cutting machine',
    detail: 'Sheet metal cut, folded and finished for indoor, window and outdoor housings.',
  },
  {
    stage: 'Module assembly',
    equipment: 'Glue dispenser · 4 assembly lines',
    detail: 'Panel bonding, board mounting, wiring and firmware loading on dedicated lines.',
  },
  {
    stage: 'Aging test',
    equipment: 'Aging racks',
    detail: 'Assembled units run under power on aging racks before final inspection.',
  },
  {
    stage: 'Electrical safety',
    equipment: 'Hipot tester · withstand voltage · resistance tester',
    detail: 'Dielectric strength, insulation resistance and electrical parameters checked per unit.',
  },
  {
    stage: 'Transport simulation',
    equipment: 'Transport shaking tester',
    detail: 'Packed units shaken to simulate freight before the carton specification is released.',
  },
  {
    stage: 'QC & packing',
    equipment: '5 QA/QC inspectors · export packing',
    detail: 'Appearance, function and packing checks, then carton or pallet packing for sea or air.',
  },
];

export const processSteps = [
  { index: '01', name: 'Specification', copy: 'Size, brightness, interface, installation environment and quantity are fixed with the buyer.' },
  { index: '02', name: 'Drawing approval', copy: 'Engineering issues the housing and mounting drawing; production starts after sign-off.' },
  { index: '03', name: 'Panel & housing', copy: 'Panels are cut and laminated to size, housings cut and finished from sheet metal.' },
  { index: '04', name: 'Assembly', copy: 'Panels, boards, power and firmware go onto the line and the unit is closed and cleaned.' },
  { index: '05', name: 'Aging & tests', copy: 'Aging run, hipot and withstand-voltage tests, resistance check and appearance inspection.' },
  { index: '06', name: 'Packing & shipping', copy: 'Export cartons or pallets, shaking simulation, documentation and dispatch to your forwarder.' },
];

export const qcChecklist = [
  'Aging run completed on racks before final inspection.',
  'Hipot and withstand-voltage tests on every assembled unit.',
  'Insulation resistance and electrical parameters measured per unit.',
  'Transport shaking simulation on packed cartons before the packing spec is released.',
  'Appearance, bezel and interface calibration checked against the approved sample.',
];

export const industries = [
  { name: 'Retail & chain stores', copy: 'Shelf-edge bars, window displays and indoor posters for campaigns and pricing.' },
  { name: 'Transport & transit', copy: 'Ceiling bars, outdoor totems and high-brightness screens for terminals and platforms.' },
  { name: 'Hospitality & venues', copy: 'Portable smart TVs, digital posters and mirror screens for hotels and showrooms.' },
  { name: 'Control rooms', copy: 'Slim-bezel video walls for command centres, security desks and lobbies.' },
  { name: 'Education & training', copy: 'Interactive flat panels and mobile smart screens for classrooms and briefing rooms.' },
  { name: 'Exhibitions & events', copy: 'Battery-powered posters and wheel-mounted screens deployed without fixed wiring.' },
];

export const inquiryChecklist = [
  'Display size, brightness and whether the unit is indoor, window-facing or outdoor.',
  'Installation method: floor stand, wall mount, ceiling hang, shelf edge or splicing wall.',
  'Quantity per size and the target delivery date for the first batch.',
  'Interface and control requirements: HDMI, Android board, CMS software, touch.',
  'Certification or voltage requirements for your market.',
];

export const factTable = [
  { label: 'Brand', value: 'VETO (registered trademark)' },
  { label: 'Registered entity', value: 'Shenzhen Veto Technology Co., Ltd. — Alibaba Company Profile' },
  { label: 'Business type', value: 'Brand holder · ODM / OEM partner' },
  { label: 'Established', value: '2012' },
  { label: 'Headquarters', value: 'Shenzhen, Guangdong, China' },
  { label: 'Facility', value: '4,643 m² · 4 production lines' },
  { label: 'Team', value: '100+ staff · 60+ experienced workers · 10+ CAD designers · 5 QA/QC inspectors' },
  { label: 'Product range', value: 'Custom commercial LCD displays from 5 to 107 inch' },
  { label: 'Catalogue', value: '397 products across 9 series' },
  { label: 'Export', value: '80+ countries · North America, Middle East, Southeast Asia, Western Europe, Africa' },
  { label: 'Certification', value: 'ISO 9001 · ISO 14001 · CE · FCC · RoHS · CCC · CQC · IP65 / IP66' },
  { label: 'Verification', value: 'TÜV Rheinland supplier assessment and onsite check' },
];

export const story = [
  'VETO has been manufacturing advertising and commercial displays since 2012, headquartered in Shenzhen with branches in other Chinese cities. The high-tech factory runs four production lines with over 100 employees, including more than 60 experienced workers, and operates as an ODM / OEM partner to a number of international brands.',
  'Engineering sits inside the plant: over ten CAD designers and structural engineers turn a sketch or a reference sample into production drawings, and around 80 new models are developed each year. Panels are cut and laminated on site, so displays are customised from 5 to 107 inches rather than assembled from fixed sizes.',
  'The factory operates an ISO 9001 quality system. Products are certified to CCC, CE, FCC and RoHS, with IP65 and IP66 housings for outdoor installations. Five QA/QC inspectors run aging, hipot, withstand-voltage, insulation-resistance and transport-shaking checks before cartons are sealed.',
  'Displays are exported to over 80 countries, with North America, the Middle East, Southeast Asia, Western Europe and Africa as the main markets. The Alibaba storefront is a TÜV Rheinland verified supplier and records 100% on-time dispatch, a 20.3% reorder rate and a 3-hour average response time.',
];

