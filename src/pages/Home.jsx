import HomeHero from '../components/home/HomeHero'
import RoomFeature from '../components/home/RoomFeature'
import RooftopFeature from '../components/home/RooftopFeature'
import StayInfo from '../components/home/StayInfo'
import LocationCta from '../components/shared/LocationCta'

export default function Home() {
  return (
    <>
      <HomeHero />
      <RoomFeature />
      <RooftopFeature />
      <StayInfo />
      <LocationCta />
    </>
  )
}
