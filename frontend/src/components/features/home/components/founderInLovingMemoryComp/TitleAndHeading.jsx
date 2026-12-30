import { Star } from "lucide-react"

const TitleAndHeading = () => {
    return (
        <div className="flex flex-col gap-0">
            <p 
                className="
                    text-[10px] sm:text-md md:text-lg
                    font-semibold
                    text-primary
                    flex flex-row items-center
                    gap-2
                "
            >
                <Star className="w-3 sm:w-4 md:w-5"/>
                <span>THEY STARTED IT. WE CARRY IT FORWARD.</span>
            </p>

            <p className="
                font-display
                text-xl sm:text-4xl
            ">
                <em className="">In</em> Loving Memory
            </p>
        </div>
    )
}

export default TitleAndHeading