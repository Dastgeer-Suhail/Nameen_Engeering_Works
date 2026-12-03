import ProductDetail from '../../components/ProductDetail'

const specs = [
  'Automatic Table Slow Feed',
  'Automatic Table Rapid Feed',
  // 'New & Improved Technique',
  'Variable Shaft Chuck Drive Motor',
  'Noiseless Hydraulic Power',
]

const lists = [
  {
    title: 'Available Models',
    variant: 'tiles',
    items: ['FH-350', 'FH-450', 'FH-550', 'FH-600', 'FH-750', 'FH-1000'],
  },
  {
    title: 'Accessories',
    items: [
      'Dresser Stand',
      'Steady Rest',
      'Wheel Dresser',
      'Radial Dresser',
      'Grinding Wheel Balancer',
    ],
  },
]

const product = {
  category: 'Crankshaft',
  tag: 'Flagship',
  title: { lead: 'CRANKSHAFT', red: 'GRINDING', tail: '' },
  breadcrumb: 'Crankshaft Grinding',
  heroDesc: 'Heavy-duty crankshaft grinding machine engineered with new & improved technique for precise grinding of crankshaft journals in automotive engines.',
  name: 'Crankshaft Grinding',
  desc: 'Heavy-duty crankshaft grinding machine for precise grinding of crankshaft journals in automotive engines. Features automatic slow and rapid table feed with noiseless hydraulic power — built with new & improved technique to international standards.',
  image: '/images/grinderNewMachine2.png',
  specs,
  lists,
}

export default function CrankshaftGrindingDetail() {
  return <ProductDetail product={product} />
}
