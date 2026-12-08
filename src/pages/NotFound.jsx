import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="pb-28">
      <PageHeader
        label="404"
        title={
          <>
            Halaman <em>tidak ditemukan</em>
          </>
        }
        lead="Mungkin tautannya sudah berubah. Mari kembali ke beranda."
      >
        <Button to="/">Kembali ke beranda</Button>
      </PageHeader>
    </div>
  )
}
