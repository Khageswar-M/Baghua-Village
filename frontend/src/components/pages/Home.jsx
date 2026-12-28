import { 
  HeroSection, 
  CircularRotatingTextSection, 
  LargeHeroPhotoFloatingWhiteCard,
  VillageApproach,
  VillageAtGlance
} from "../features/home"

const Home = () => {
  return (
    <div className="px-8 md:px-20">
      <HeroSection />
      <CircularRotatingTextSection />
      <LargeHeroPhotoFloatingWhiteCard />
      <VillageApproach />
      <VillageAtGlance />
    </div>
  )
}

export default Home