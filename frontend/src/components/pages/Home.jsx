import { 
  HeroSection, 
  CircularRotatingTextSection, 
  LargeHeroPhotoFloatingWhiteCard,
  VillageApproach,
  VillageAtGlance,
  DurgaPujaSpotLight,
  FoundersInLovingMemory,
  CurrentCommittee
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
      <CurrentCommittee />
    </div>
  )
}

export default Home