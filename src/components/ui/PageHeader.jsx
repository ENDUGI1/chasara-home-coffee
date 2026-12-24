import Container from './Container'

/** Kepala halaman: judul, pengantar, dan aksi opsional. */
export default function PageHeader({ title, lead, children }) {
  return (
    <section className="bg-laut-900 text-white">
      <Container className="py-14 lg:py-20">
        <h1 className="max-w-3xl text-[clamp(2rem,4.6vw,3.75rem)]">{title}</h1>
        {lead && <p className="mt-5 max-w-lg text-lg">{lead}</p>}
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </section>
  )
}
