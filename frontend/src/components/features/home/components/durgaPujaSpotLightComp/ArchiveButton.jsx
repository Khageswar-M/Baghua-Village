import { ArrowRight } from "lucide-react";

const ArchiveButton = () => {

    const handleArchiveBtnClick = () => {
        console.log("ArchiveButton -> Clicked");
    }

    return (
        <div className="mt-4">
            <button
                className='
                group
                bg-black
                px-5 py-2
                rounded-full
                shadow
            '
                onClick={handleArchiveBtnClick}
            >
                <p className="
                    flex flex-row gap-2 items-center
                    shrink-0
                    text-[10px] sm:text-sm lg:text-lg
                    font-semibold 
                  text-white
                    cursor-pointer
                    transition-[gap] duration-200
                    group-hover:gap-3
                ">
                    View Complete Archive <ArrowRight className="w-3 sm:w-4 stroke-3" />
                </p>
            </button>
        </div>
    )
}

export default ArchiveButton