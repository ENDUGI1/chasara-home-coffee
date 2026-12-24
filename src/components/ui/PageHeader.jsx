import Container from './Container'
import PhotoSplit from './PhotoSplit'

/** Kepala halaman: judul, pengantar, aksi opsional, dan foto opsional. */
export default function PageHeader({ title, lead, photo, children }) {
  const content = (
    <>
      <h1 className="max-w-3xl text-[clamp(2rem,4.6vw,3.75rem)]">{title}</h1>
      {lead && <p className="mt-5 max-w-lg text-lg">{lead}</p>}
      {children && <div className="mt-7">{children}</div>}
    </>
  )

  if (photo) {
    return (
      <PhotoSplit photo={photo} priority className="lg:h-[34rem]" photoClassName="object-[50%_62%]">
        {content}
      </PhotoSplit>
    )
  }

  return (
    <section className="bg-laut-900 text-white">
      <Container className="py-14 lg:py-20">{content}</Container>
    </section>
  )
}
