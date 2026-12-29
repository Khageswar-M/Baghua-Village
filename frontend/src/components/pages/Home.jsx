import { 
  HeroSection, 
  CircularRotatingTextSection, 
  LargeHeroPhotoFloatingWhiteCard,
  VillageApproach,
  VillageAtGlance,
  DurgaPujaSpotLight
} from "../features/home"

const Home = () => {
  return (
    <div className="px-8 md:px-20">
      <HeroSection />
      <CircularRotatingTextSection />
      <LargeHeroPhotoFloatingWhiteCard />
      <VillageApproach />
      <VillageAtGlance />
      <DurgaPujaSpotLight />
    </div>
  )
}

export default Home