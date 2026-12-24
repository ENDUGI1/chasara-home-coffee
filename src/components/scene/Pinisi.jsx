const HULL = 'M8 126C24 134 44 137 92 137s70-5 92-24l28-9-26 17c-9 21-22 33-44 34H44C24 155 13 144 8 126Z'

/** Tujuh layar, sesuai pinisi asli: tiga cocor, dua layar besar, dua layar puncak. */
const SAILS = [
  'M94 124V52L62 64c-2 24 0 44 4 60Z',
  'M94 47V20L66 58Z',
  'M50 122V70L26 80c-1 18 0 30 3 42Z',
  'M50 65V44L30 73Z',
  'M102 38c12 26 22 52 34 82h-28c-5-26-7-52-6-82Z',
  'M106 32c20 24 40 54 58 84l-21 4c-12-32-24-62-37-88Z',
  'M108 24c30 22 60 50 88 82l-24 8C152 80 130 50 108 24Z',
]

/** Kapal pinisi, nama kampung tempat Chasara berada. */
export default function Pinisi({ sail, hull, ...props }) {
  return (
    <svg viewBox="0 0 216 160" aria-hidden="true" {...props}>
      <path d="M98 14v124M53 38v100" stroke={hull} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M30 134v-14h26v16Z" fill={hull} />
      <g fill={sail}>
        {SAILS.map((path) => (
          <path key={path} d={path} />
        ))}
      </g>
      <path d={HULL} fill={hull} />
    </svg>
  )
}
