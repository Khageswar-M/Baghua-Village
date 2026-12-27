
import { 
    AboutTheVillage,
    HorizontalCarousel
 } from "./components"

const VillageApproach = () => {
  return (
    <div className="mt-25 sm:mt-35 md:mt-45 flex flex-col items-center">
        <AboutTheVillage />
        <HorizontalCarousel />
    </div>
  )
}

export default VillageApproach