import HomeHero from '../components/home/HomeHero'
import Introduction from '../components/home/Introduction'
import RoomFeature from '../components/home/RoomFeature'
import PhotoTriptych from '../components/home/PhotoTriptych'
import Amenities from '../components/home/Amenities'
import CoffeeSection from '../components/home/CoffeeSection'
import StayInfo from '../components/home/StayInfo'
import ClosingCta from '../components/shared/ClosingCta'

export default function Home() {
  return (
    <>
      <HomeHero />
      <Introduction />
      <RoomFeature />
      <PhotoTriptych />
      <Amenities />
      <CoffeeSection />
      <StayInfo />
      <ClosingCta />
    </>
  )
}
