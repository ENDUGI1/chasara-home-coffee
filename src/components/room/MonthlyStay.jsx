import Button from '../ui/Button'
import { CONTACTS, GREETINGS } from '../../data/site'
import { cx } from '../../lib/cx'
import { whatsappUrl } from '../../lib/whatsapp'

export default function MonthlyStay({ className }) {
  return (
    <div className={cx('flex flex-wrap items-center justify-between gap-6 rounded-control bg-kaca-100 p-6 sm:p-8', className)}>
      <div>
        <h3 className="text-xl">Butuh tinggal lebih lama?</h3>
        <p className="mt-2">Kamar juga bisa disewa bulanan. Harganya tanya langsung ke kami.</p>
      </div>
      <Button href={whatsappUrl(CONTACTS.reservation.wa, GREETINGS.monthly)} variant="outline">
        Tanya sewa bulanan
      </Button>
    </div>
  )
}
