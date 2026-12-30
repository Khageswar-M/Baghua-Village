import { 
  HeroSection, 
  CircularRotatingTextSection, 
  LargeHeroPhotoFloatingWhiteCard,
  VillageApproach,
  VillageAtGlance,
  DurgaPujaSpotLight,
  FoundersInLovingMemory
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
      <FoundersInLovingMemory />
    </div>
  )
}

export default Home