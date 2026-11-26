import ProductDetail from '../components/ProductDetail'

const specs = [
  'Non Movable Screw System of Slide Motor',
  'Automatic Slide Lift Motor',
  'Variable Gear Feed / Variable Hydraulic Feed',
  'Exact Induction for Tool Cut Face',
  'Long Life Heavy Duty 2 B.S.W and 3 B.S.W Slides Screw',
  'Total Cast Iron Pillar and Body',
]

const workingCapacity = [
  { label: 'Bed Slide Feed', value: 'Hydraulic 38"' },
  { label: 'Feed Type', value: 'Variable Gear Feed' },
  { label: 'Max Distance (Chuck to Slide)', value: '24"' },
  { label: 'Maximum Width of Face', value: '15"' },
  { label: 'Max Cut per Round of Wheel', value: '0.007"' },
  { label: 'Gear Motor RPM', value: '900 & 1400 RPM' },
  { label: 'Tool Face RPM', value: '100 to 350 RPM' },
]

const product = {
  category: 'Head Refacer',
  tag: 'Best Seller',
  title: { lead: 'HEAD', red: 'REFACER', tail: 'MACHINE' },
  breadcrumb: 'Head Refacer Machine',
  heroDesc: 'Precision head refacing machine for resurfacing cylinder heads and engine blocks. Engineered to international standards for optimal engine performance.',
  name: 'Head Refacer Machine',
  desc: 'Precision head refacing machine for resurfacing cylinder heads and engine blocks. Ensures perfect flatness and surface finish for optimal engine performance. All components manufactured to international standards.',
  image: '/images/headreFacer.png',
  specs,
  workingCapacity,
}

export default function HeadRefacerDetail() {
  return <ProductDetail product={product} />
}
