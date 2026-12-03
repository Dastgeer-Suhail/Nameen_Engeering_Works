import ProductDetail from '../../components/ProductDetail'

const workingCapacity = [
  { label: 'Boring Diameter Range', value: '45 to 200 mm' },
  { label: 'Boring Length, Maximum', value: '500 mm' },
  { label: 'Boring Spindle Speeds', value: '160 to 580 RPM' },
  { label: 'Head Feed per Rev.', value: 'Multiple feed options' },
  // { label: 'Head Travel', value: '650 mm' },
  { label: 'Useful Table Area', value: '5 ft by 20 inches' },
  { label: 'Longitudinal Table Travel', value: '4 ft' },
  { label: 'Cross Table Travel', value: '6 inches' },
  // { label: 'Spindle Axis to Column', value: '365 mm' },
  // { label: 'Height, Table to ZB2', value: '165 to 715 mm' },
  // { label: 'Height, Table to ZB3', value: '100 to 650 mm' },
]

const standardEquipment = [
  'S1 Boring Equipment, Range: 42–68 mm',
  'S2 Boring Equipment, Range: 66–100 mm',
  'S3 Boring Equipment, Range: 93–152 mm',
  'S4 Boring Head, Range: 145–210 mm',
  'Micrometers for Tool Setting, 1-No.',
  // 'Bore Centering Attachment (S2, S3, S4)',
  'Cutting Tools for Boring and Chamfering',
  'Spacer Blocks, Height = 130 mm, 2-Nos.',
  'Spacer Blocks, Height = 175 mm, 2-Nos.',
  'Job Holding Fixtures, 2-Nos.',
  'Clamps with Bolts, 4-Nos.',
  'T-slotted Bolts, 5/8", 12-Nos.',
  'Table Guards and Slide Dust Covers',
]

const extraEquipment = [
  ' Universal Fixture for V-Type Engine Blocks',
  ' Device for Tool Sharpening and Lapping',
  ' Diamond Disc for Tool Lapping',
  ' Set of Carbide Boring Tools, 6-Nos.',
  ' Cylinder-Liner Boring Attachment',
]

const product = {
  category: 'Boring',
  tag: 'New',
  title: { lead: 'CYLINDER', red: 'BORING', tail: '' },
  breadcrumb: 'Cylinder Boring',
  heroDesc: 'Our Cylinder Boring Machine is designed for heavy-duty operations and high-precision performance. It accurately restores and smooths engine block cylinder bores, ensuring precise alignment and a superior finish with its facing chuck.',
  name: 'Cylinder Boring',
  desc: 'Our Cylinder Boring Machine is designed for heavy-duty operations and high-precision performance. It accurately restores and smooths engine block cylinder bores, ensuring precise alignment and a superior finish with its facing chuck.',
  image: '/images/cylinder_boring_machine.png',
  workingCapacity,
  lists: [
    { title: 'Available Models', variant: 'tiles', items: ['S200', 'S200+'] },
    { title: 'Standard Equipment', items: standardEquipment },
    { title: 'Extra Equipment', items: extraEquipment },
  ],
}

export default function CylinderBoringDetail() {
  return <ProductDetail product={product} />
}
