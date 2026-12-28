import { 
    VillageAtGlanceTitle,
    StatCards,
    VillageMap
 } from "./components";

const VillageAtGlance = () => {
  return (
    <div className="flex flex-col mt-20">
        <VillageAtGlanceTitle />
        <StatCards />
        <VillageMap />
    </div>
  )
}

export default VillageAtGlance;