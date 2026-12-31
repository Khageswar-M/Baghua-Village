import { 
    CurrentCommitteeTitleAndHeading,
    FeaturedPresidentAndSecretary,
    OtherCommitteeRoles
 } from "./components"

const CurrentCommittee = () => {
  return (
    <section className="p-7 rounded-md  mt-20">
        <CurrentCommitteeTitleAndHeading />
        <FeaturedPresidentAndSecretary />
        <OtherCommitteeRoles />
    </section>
  )
}

export default CurrentCommittee