import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'

export default function NotFound() {
  return (
    <PageHeader title="Halaman ini tidak ada" lead="Tautannya mungkin salah ketik atau sudah dipindah.">
      <Button to="/">Kembali ke beranda</Button>
    </PageHeader>
  )
}
