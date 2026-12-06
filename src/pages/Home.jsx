import HomeHero from '../components/home/HomeHero'
import FactsStrip from '../components/home/FactsStrip'
import BuildingDirectory from '../components/home/BuildingDirectory'
import RoomSpotlight from '../components/home/RoomSpotlight'
import CoffeeNight from '../components/home/CoffeeNight'
import BeforeYouCome from '../components/home/BeforeYouCome'
import ClosingCta from '../components/shared/ClosingCta'

export default function Home() {
  return (
    <>
      <HomeHero />
      <FactsStrip />
      <BuildingDirectory />
      <RoomSpotlight />
      <CoffeeNight />
      <BeforeYouCome />
      <ClosingCta />
    </>
  )
}
