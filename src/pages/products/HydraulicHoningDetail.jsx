import ProductDetail from '../../components/ProductDetail'

const specs = [
  // 'With Extra Power and Working Capacity Based on International Standard',
  'Single and Double Cylinder',
  'Hydraulic Feed System',
  // 'Digital Readout for Precision Measurement',
  'Adjustable Honing Head for Multiple Bore Sizes',
  'Variable Speed Control',
]

const workingCapacity = [
  { label: 'Cylinder Type', value: 'Single & Double Cylinder' },
  { label: 'Feed System', value: 'Hydraulic Feed' },
  // { label: 'Standard', value: 'International Standard' },
  // { label: 'Power Rating', value: 'Extra Power Configuration' },
]

const product = {
  category: 'Honing',
  tag: 'Popular',
  title: { lead: 'HYDRAULIC', red: 'HONING', tail: '' },
  breadcrumb: 'Hydraulic Honing',
  heroDesc: 'Vertical hydraulic honing machine with extra power for precision honing of engine cylinders and bores. Built to international standards with single and double cylinder options.',
  name: 'Hydraulic Honing',
  desc: 'Vertical hydraulic honing machine for precision honing of engine cylinders and bores. Achieves superior surface finish and perfect roundness with digital readout. Available in single and double cylinder configurations — all built to international standards.',
  image: '/images/hydrolic_honning_machine.png',
  specs,
  workingCapacity,
}

export default function HydraulicHoningDetail() {
  return <ProductDetail product={product} />
}
