import ProductDetail from '../../components/ProductDetail'

const specs = [
  // 'Non Movable Screw System of Slide Motor',
  'Rapid Slide Lift Motor',
  'Variable Gear Feed ',
  'Exact Induction for Tool Cut Face',
  'Long Life Heavy Duty Slides Screws',
  'Total Cast Iron Pillar and Body',
]

const workingCapacity = [
  { label: 'Bed Slide Feed', value: '40"' },
  { label: 'Feed Type', value: 'Variable Gear Feed' },
  { label: 'Max Distance (Chuck to Slide)', value: '24"' },
  { label: 'Maximum Width of Face', value: '15"' },
  { label: 'Max Cut per Round of Wheel', value: '0.007"' },
  // { label: 'Gear Motor RPM', value: '900 RPM' },
  { label: 'Tool Face RPM', value: '100 to 350 RPM' },
]

const lists = [
  {
    title: 'Available Models',
    variant: 'tiles',
    items: ['HR-40'],
  },
  {
    title: 'Accessories',
    items: ['V-Type Head Refacing Attachment'],
  },
]

const product = {
  category: 'Head Refacer',
  tag: 'Best Seller',
  title: { lead: 'HEAD', red: 'REFACER', tail: '' },
  breadcrumb: 'Head Refacer',
  heroDesc: 'Precision head refacing machine for resurfacing cylinder heads and engine blocks. Engineered to international standards for optimal engine performance.',
  name: 'Head Refacer',
  desc: 'Precision head refacing machine for resurfacing engine heads and engine blocks. Ensures perfect flatness and surface finish for optimal engine performance. All components manufactured to international standards.',
  image: '/images/headreFacer2.png',
  specs,
  workingCapacity,
  lists,
}

export default function HeadRefacerDetail() {
  return <ProductDetail product={product} />
}
