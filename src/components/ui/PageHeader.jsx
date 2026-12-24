import Container from './Container'
import SkyScene from '../scene/SkyScene'
import { useSky } from '../../features/sky/useSky'

/** Kepala halaman: langit Klandasan pada jam sekarang, dengan garis laut di bawahnya. */
export default function PageHeader({ title, lead, children }) {
  const { sky } = useSky()

  return (
    <section className="relative overflow-hidden" style={{ color: sky.ink, backgroundColor: sky.top }}>
      <SkyScene sky={sky} view="strip" />
      <Container className="relative pb-44 pt-32 sm:pb-40 lg:pt-36">
        <h1 className="max-w-3xl text-[clamp(2rem,4.6vw,3.75rem)]">{title}</h1>
        {lead && <p className="mt-5 max-w-lg text-lg font-medium">{lead}</p>}
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </section>
  )
}
