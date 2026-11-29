import ProductDetail from '../../components/ProductDetail'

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
  { label: 'Application', value: 'Crankshaft Journals' },
]
//Models: FH-350 (3.5 ft), FH-450, FH-550, FH-600, FH-750 FH-1000, 
//Asscerios: Dresser stand, steady rest, wheel dresser, radial dresser, grindng wheel balancer

const product = {
  category: 'Crankshaft',
  tag: 'Flagship',
  title: { lead: 'CRANKSHAFT', red: 'GRINDING', tail: '' },
  breadcrumb: 'Crankshaft Grinding',
  heroDesc: 'Heavy-duty crankshaft grinding machine engineered with new & improved technique for precise grinding of crankshaft journals in automotive engines.',
  name: 'Crankshaft Grinding',
  desc: 'Heavy-duty crankshaft grinding machine (NEW branded) for precise grinding of crankshaft journals in automotive engines. Features automatic slow and rapid table feed with noiseless hydraulic power — built with new & improved technique to international standards.',
  image: '/images/grinderNewMachine2.png',
  specs,
  workingCapacity,
}

export default function CrankshaftGrindingDetail() {
  return <ProductDetail product={product} />
}
