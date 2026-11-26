import ProductDetail from '../components/ProductDetail'

const specs = [
  'Automatic Table Slow Feed',
  'Automatic Table Rapid Feed',
  'New & Improved Technique',
  'Variable Shaft Chuck Drive Motor',
  'Noiseless Hydraulic Power',
]

const workingCapacity = [
  { label: 'Table Feed', value: 'Automatic Slow & Rapid' },
  { label: 'Drive Motor', value: 'Variable Shaft Chuck Drive' },
  { label: 'Hydraulic System', value: 'Noiseless Hydraulic Power' },
  { label: 'Standard', value: 'International Standard' },
  { label: 'Application', value: 'Crankshaft Journals, Pins & Bearing Surfaces' },
]

const product = {
  category: 'Crankshaft',
  tag: 'Flagship',
  title: { lead: 'CRANKSHAFT', red: 'GRINDING', tail: 'MACHINE' },
  breadcrumb: 'Crankshaft Grinding Machine',
  heroDesc: 'Heavy-duty crankshaft grinding machine engineered with new & improved technique for precise grinding of crankshaft journals, pins, and bearing surfaces in automotive engines.',
  name: 'Crankshaft Grinding Machine',
  desc: 'Heavy-duty crankshaft grinding machine (NEW branded) for precise grinding of crankshaft journals, pins, and bearing surfaces in automotive engines. Features automatic slow and rapid table feed with noiseless hydraulic power — built with new & improved technique to international standards.',
  image: '/images/grinderNewMachine.png',
  specs,
  workingCapacity,
}

export default function CrankshaftGrindingDetail() {
  return <ProductDetail product={product} />
}
