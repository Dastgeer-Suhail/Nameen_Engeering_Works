import ProductDetail from '../../components/ProductDetail'

const specs = [
  'Automatic Single & Double Action',
  'Automatic Table Lift Break Motor',
  'Non Leakage System',
  'Max Power Hydraulic',
  'Power Screw',
  'Super Power Machine'
]

const workingCapacity = [
  { label: 'Model', value: 'HP-100' },
  { label: 'Capacity', value: '30 – 100 Ton' },
]

const product = {
  category: 'Hydraulic',
  tag: 'New',
  title: { lead: 'HYDRAULIC', red: 'PRESS', tail: '' },
  breadcrumb: 'Hydraulic Press',
  heroDesc: 'Heavy-duty hydraulic press with automatic single & double action system. Engineered for precision metal forming, bearing pressing, and straightening operations.',
  name: 'Hydraulic Press',
  desc: 'Heavy-duty H-frame hydraulic press for metal forming, bearing pressing, and straightening operations. Fitted with automatic single & double action system, precision pressure gauge, and an adjustable ram — all built to international standards.',
  image: '/images/hydrolic_press.png',
  specs,
  workingCapacity,
}

export default function HydraulicPressDetail() {
  return <ProductDetail product={product} />
}
