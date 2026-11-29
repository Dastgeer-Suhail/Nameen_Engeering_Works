import ProductDetail from '../../components/ProductDetail'

const workingCapacity = [
  { label: 'Boring Diameter Range', value: '30 to 200 mm' },
  { label: 'Boring Length, Maximum', value: '500 mm' },
  { label: 'Boring Spindle Speeds', value: '160 to 580 RPM Stepless' },
  { label: 'Head Feed per Rev.', value: '0.06, 0.12, 0.18 mm' },
  { label: 'Head Travel', value: '650 mm' },
  { label: 'Useful Table Area', value: '1470 X 460 mm (1770 X 460 mm)' },
  { label: 'Longitudinal Table Travel', value: '1200 mm' },
  { label: 'Cross Table Travel', value: '125 mm' },
  { label: 'Spindle Axis to Column', value: '365 mm' },
  { label: 'Height, Table to ZB2', value: '165 to 715 mm' },
  { label: 'Height, Table to ZB3', value: '100 to 650 mm' },
]

const standardEquipment = [
  'ZB1 Boring Equipment, Range: 42–68 mm',
  'ZB2 Boring Equipment, Range: 66–100 mm',
  'ZB3 Boring Equipment, Range: 93–152 mm',
  'ZB4 Boring Head, Range: 145–210 mm',
  'Micrometers for Tool Setting, 1-No.',
  'Bore Centering Attachment (ZB2, ZB3, ZB4)',
  'Cutting Tools for Boring and Chamfering',
  'Spacer Blocks, Height = 130 mm, 2-Nos.',
  'Spacer Blocks, Height = 175 mm, 2-Nos.',
  'Job Holding Fixtures, 2-Nos.',
  'Clamps with Bolts, 4-Nos.',
  'T-slotted Bolts, M16, 12-Nos.',
  'Table Guards and Slide Dust Covers',
]

const extraEquipment = [
  'CBM-201 Universal Fixture for V-Type Engine Blocks',
  'CBM-202 Device for Tool Sharpening and Lapping',
  'CBM-203 Diamond Disc for Tool Lapping',
  'CBM-204 Set of Carbide Boring Tools, 6-Nos.',
  'CBM-205 Bore Centering Attachment for ZB1',
  'CBM-206 Cylinder-Liner Boring Attachment',
]

const product = {
  category: 'Boring',
  tag: 'New',
  title: { lead: 'CYLINDER', red: 'BORING', tail: '' },
  breadcrumb: 'Cylinder Boring',
  heroDesc: 'Boring diameter range 30 to 200 mm, maximum boring length 500 mm and stepless spindle speeds from 160 to 580 RPM.',
  name: 'Cylinder Boring',
  desc: 'Boring diameter range 30 to 200 mm, maximum boring length 500 mm and stepless spindle speeds from 160 to 580 RPM.',
  image: '/images/cylinder_boring_machine.png',
  workingCapacity,
  lists: [
    { title: 'Standard Equipment', items: standardEquipment },
    { title: 'Extra Equipment', items: extraEquipment },
  ],
}

export default function CylinderBoringDetail() {
  return <ProductDetail product={product} />
}
