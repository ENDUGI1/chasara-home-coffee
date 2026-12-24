import { useId } from 'react'
import Pinisi from './Pinisi'
import { cx } from '../../lib/cx'

const HORIZON = 560

/** full: pemandangan utuh dari rooftop. strip: langit & garis laut saja (kepala halaman). */
const VIEWS = {
  full: { box: '0 0 1600 900', top: 0 },
  strip: { box: '0 150 1600 480', top: 150 },
}

function Headland({ sky }) {
  const houses = [28, 66, 92, 140, 176, 214, 262, 300, 348, 392, 430]
  return (
    <>
      <path
        fill={sky.headland}
        d="M0 560v-26c40-10 70-4 104-14 44-12 88-4 120 6 50-8 92 0 138 14 44 6 84 12 128 20Z"
      />
      <g fill="#ffd36e" opacity={sky.lamps}>
        {houses.map((x, i) => (
          <circle key={x} cx={x} cy={552 - (i % 3) * 5} r="2.2" />
        ))}
      </g>
    </>
  )
}

function SeaGlints({ color }) {
  const glints = [
    [560, 584, 120], [700, 600, 60], [930, 592, 170], [1180, 612, 90], [240, 606, 110], [420, 628, 70],
    [820, 630, 130], [1060, 650, 80], [1320, 590, 130], [620, 662, 90], [1450, 640, 100],
  ]
  return (
    <g stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.55">
      {glints.map(([x, y, length]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y}h${length}`} />
      ))}
    </g>
  )
}

function TinRoofs({ sky, ribs }) {
  const roofs = ['M-20 900V742l330-46 300 78v126Z', 'M900 900V764l360-58 360 76v118Z', 'M440 900V790l300-64 300 74v100Z']
  return (
    <>
      {roofs.map((path) => (
        <g key={path}>
          <path d={path} fill={sky.roof} />
          <path d={path} fill={`url(#${ribs})`} />
        </g>
      ))}
    </>
  )
}

const ARCH = 'v-22c0-9 5-13 8-17 3 4 8 8 8 17v22Z'

/** Masjid beratap hijau yang kelihatan dari railing. */
function Mosque({ sky }) {
  const windows = [572, 606, 640, 674]
  return (
    <g transform="translate(96 0)">
      <path d="M560 800V690h144v110Z" fill={sky.wall} />
      {windows.map((x) => (
        <path key={x} d={`M${x} 742${ARCH}`} fill={sky.steel} />
      ))}
      <g fill="#ffd36e" opacity={sky.lamps}>
        {windows.map((x) => (
          <path key={x} d={`M${x} 742${ARCH}`} />
        ))}
      </g>
      <path d="M536 694c34-10 52-24 66-44h60c14 20 32 34 66 44Z" fill={sky.mosque} />
      <path d="M588 654c18-6 24-14 30-26h28c6 12 12 20 30 26Z" fill={sky.mosque} />
      <path d="M617 630c-3-18 9-22 15-36 6 14 18 18 15 36Z" fill={sky.mosque} />
      <path d="M632 597v-18" stroke={sky.steel} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

/** Tajuk ketapang: payung datar di bawah, melengkung di atas. */
const canopy = (x, y, width, height) =>
  `M${x} ${y}c${width * 0.08} ${-height * 0.9} ${width * 0.3} ${-height} ${width * 0.5} ${-height}s${width * 0.42} ${height * 0.1} ${width * 0.5} ${height}c${-width * 0.3} ${height * 0.22} ${-width * 0.7} ${height * 0.22} ${-width} 0Z`

function Trees({ sky }) {
  const tall = [[1052, 596, 116, 26], [1090, 572, 92, 26], [1036, 630, 104, 26], [1108, 626, 100, 30], [1062, 664, 128, 28]]
  const round = [[1150, 690, 130, 62], [1206, 668, 116, 66], [1130, 740, 200, 76]]
  return (
    <g>
      <path d="M1122 790c-2-70 8-140 2-214M1122 660l-34-32M1122 652l34-28" stroke={sky.treeDeep} strokeWidth="8" fill="none" />
      <g fill={sky.tree}>
        {tall.map((shape) => (
          <path key={shape.join()} d={canopy(...shape)} />
        ))}
      </g>
      <g fill={sky.treeDeep}>
        {round.map((shape) => (
          <path key={shape.join()} d={canopy(...shape)} />
        ))}
      </g>
    </g>
  )
}

/** Atap rangka baja dengan lampu, di sisi kanan rooftop. */
function Pergola({ sky, glow }) {
  const lampX = [1330, 1376, 1422, 1468, 1514, 1560]
  return (
    <g>
      <g stroke={sky.steel} fill="none">
        <path d="M1296 900V306" strokeWidth="13" />
        <path d="M1290 306h330M1290 306l330-175" strokeWidth="11" />
        <path d="M1376 306l244-110M1456 306l164-66M1536 306l84-30" strokeWidth="6" />
        <path d="M1364 266h256M1438 226h182M1512 188h108" strokeWidth="6" />
      </g>
      {lampX.map((x) => (
        <g key={x}>
          <path d={`M${x} 310v14`} stroke={sky.steel} strokeWidth="3" />
          <circle cx={x} cy="332" r="44" fill={`url(#${glow})`} opacity={sky.lamps} />
          <circle cx={x} cy="332" r="8" fill="#fff3cf" opacity={0.35 + sky.lamps * 0.65} />
        </g>
      ))}
    </g>
  )
}

/** Ilustrasi pemandangan dari rooftop lantai 3, diwarnai oleh palet `sky`. */
export default function SkyScene({ sky, view = 'full', className }) {
  const id = useId()
  const { box, top } = VIEWS[view]
  const isFull = view === 'full'

  return (
    <svg
      viewBox={box}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={cx('absolute inset-0 h-full w-full', className)}
    >
      <defs>
        <linearGradient id={`${id}sky`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={top} y2={HORIZON}>
          <stop offset="0.62" stopColor={sky.top} />
          <stop offset="1" stopColor={sky.horizon} />
        </linearGradient>
        <linearGradient id={`${id}sea`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={HORIZON} y2="760">
          <stop offset="0" stopColor={sky.seaFar} />
          <stop offset="1" stopColor={sky.seaNear} />
        </linearGradient>
        <pattern id={`${id}ribs`} width="16" height="10" patternUnits="userSpaceOnUse" patternTransform="skewX(-14)">
          <path d="M0 0h5v10H0Z" fill={sky.roofRib} />
        </pattern>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#ffd36e" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffd36e" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height={HORIZON} fill={`url(#${id}sky)`} />
      <rect y={HORIZON} width="1600" height="340" fill={`url(#${id}sea)`} />
      <Headland sky={sky} />
      <SeaGlints color={sky.horizon} />
      <Pinisi x="872" y="478" width="122" height="92" sail={sky.sail} hull={sky.hull} />

      <circle cx="884" cy="543" r="3.5" fill="#ffd36e" opacity={sky.lamps} />

      {isFull && (
        <>
          <Mosque sky={sky} />
          <Trees sky={sky} />
          <TinRoofs sky={sky} ribs={`${id}ribs`} />
          <Pergola sky={sky} glow={`${id}glow`} />
        </>
      )}
    </svg>
  )
}
