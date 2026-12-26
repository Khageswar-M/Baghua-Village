import { HeroSection, CircularRotatingTextSection, LargeHeroPhotoFloatingWhiteCard } from "../features/home"

const Home = () => {
  return (
    <div className="px-8 md:px-20">
      <HeroSection />
      <CircularRotatingTextSection />
      <LargeHeroPhotoFloatingWhiteCard />
    </div>
  )
}

export default Home