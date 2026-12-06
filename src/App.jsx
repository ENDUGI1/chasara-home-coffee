import { Route, Routes } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import Home from './pages/Home'
import Kamar from './pages/Kamar'
import Coffee from './pages/Coffee'
import Reservasi from './pages/Reservasi'
import Kontak from './pages/Kontak'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kamar" element={<Kamar />} />
          <Route path="/coffee" element={<Coffee />} />
          <Route path="/reservasi" element={<Reservasi />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
