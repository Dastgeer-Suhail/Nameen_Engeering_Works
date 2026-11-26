import ProductDetail from '../components/ProductDetail'

const specs = [
  'Lowest Cut Range of Wheel 0.002" per Round',
  'Rod Through Gauge with Dial Indicator',
  'Same Line of Both Heads for Grinding & Tool Cut',
  'Micrometer Gauge for Tool Adjusting',
  'Grinding Wheels Spare Quantity: 6',
  'First Time in Pakistan — Combined Boring & Grinding System',
]

const workingCapacity = [
  { label: 'Max Length of Rod for Boring & Grinding', value: '18"' },
  { label: 'Max Outer Range of Grinding Wheel', value: '1¼" to 30 mm' },
  { label: 'Tool Bars Diameter', value: '¾",  1",  1¼"' },
  { label: 'Bore Depth', value: '4½"' },
  { label: 'Max Distance Between Heads', value: '18"' },
  { label: 'Grinding Wheel Speed', value: '4800 RPM' },
  { label: 'Outer Chuck Speed', value: '70 RPM' },
  { label: 'Tool Head RPM Steps', value: '420 / 700 / 1150' },
]

const product = {
  category: 'Rod Boring',
  tag: 'Heavy Duty',
  title: { lead: 'ROD', red: 'BORING', tail: 'MACHINE' },
  breadcrumb: 'Rod Boring Machine',
  heroDesc: 'Precision rod boring machine for reboring connecting rods to exact tolerances. First time in Pakistan — a combined boring & grinding system for automotive engine reconditioning workshops.',
  name: 'Rod Boring Machine',
  desc: 'Precision rod boring machine for reboring connecting rods to exact tolerances. Essential for engine reconditioning workshops — featuring a dual spindle setup, variable speed control, coolant system, and a precision chuck. Built to exceed international standards.',
  highlight: 'First Time in Pakistan — Combined Boring & Grinding',
  image: '/images/rod_boring.png',
  specs,
  workingCapacity,
}

export default function RodBoringDetail() {
  return <ProductDetail product={product} />
}
