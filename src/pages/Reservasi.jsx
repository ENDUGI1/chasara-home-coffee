import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import Toast from '../components/ui/Toast'
import BookingForm from '../components/booking/BookingForm'
import BookingSummary from '../components/booking/BookingSummary'
import { useBookingForm } from '../hooks/useBookingForm'
import { useBookingSubmit } from '../hooks/useBookingSubmit'
import { DEFAULT_ROOM, getRoomById } from '../data/rooms'
import { CONTACTS } from '../data/site'
import { buildBookingMessage } from '../features/booking/bookingMessage'
import { whatsappUrl } from '../lib/whatsapp'

const SUCCESS_MESSAGE = 'Terima kasih. Silakan lanjutkan konfirmasi di WhatsApp yang baru terbuka.'

export default function Reservasi() {
  const [params] = useSearchParams()
  const initialRoom = getRoomById(params.get('kamar')) ?? DEFAULT_ROOM

  const booking = useBookingForm(initialRoom?.id)
  const { submit, submitting, error } = useBookingSubmit()
  const [toast, setToast] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const invalidField = booking.validate()
    if (invalidField) {
      document.getElementById(invalidField)?.focus()
      return
    }

    const data = booking.toBooking()
    await submit(data)
    window.open(whatsappUrl(CONTACTS.reservation.wa, buildBookingMessage(data)), '_blank', 'noopener')
    setToast(SUCCESS_MESSAGE)
  }

  return (
    <>
      <PageHeader
        label="Reservasi"
        title={
          <>
            Rencanakan <em>masa inap</em> Anda
          </>
        }
        lead="Isi tanggal dan data singkat Anda. Kami akan mengonfirmasi ketersediaan kamar melalui WhatsApp."
      />

      <section className="pb-20 lg:pb-28">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <BookingForm
              form={booking.form}
              errors={booking.errors}
              limits={booking.limits}
              room={booking.room}
              onChange={booking.setField}
              onSubmit={handleSubmit}
              submitting={submitting}
              submitError={error}
            />
          </div>
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <BookingSummary room={booking.room} form={booking.form} nights={booking.nights} total={booking.total} />
            </div>
          </aside>
        </Container>
      </section>

      <Toast message={toast} onClose={() => setToast('')} />
    </>
  )
}
