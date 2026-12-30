import { 
    CurrentCommitteeTitleAndHeading,
    FeaturedPresidentAndSecretary,
    OtherCommitteeRoles
 } from "./components"

const CurrentCommittee = () => {
  return (
    <section className="p-7 rounded-md bg-primary-container shadow-lg mt-20">
        <CurrentCommitteeTitleAndHeading />
        <FeaturedPresidentAndSecretary />
        <OtherCommitteeRoles />
    </section>
  )
}

export default CurrentCommittee