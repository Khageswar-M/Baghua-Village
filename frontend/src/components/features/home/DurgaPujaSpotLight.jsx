import {
    SpotLightTitleDesc,
    SpotLightImage,
    HightLightStrip,
    ArchiveButton
} from "./components"

const DurgaPujaSpotLight = () => {

    return (
        <section
            className="
            grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]
            lg:min-h-128
            bg-white mt-20
            rounded-md shadow
            overflow-hidden
        ">
            <div className="
                p-5 sm:p-6 md:p-6 lg:col-start-1 lg:row-start-1 lg:p-8 lg:pb-0
            ">
                <SpotLightTitleDesc />
            </div>

            <div className="
                h-64 sm:h-80 md:h-104 lg:h-full
                p-5 sm:p-6 md:p-6 lg:p-8
                lg:col-start-2 lg:row-start-1 lg:row-span-3
                overflow-hidden
            ">
                <SpotLightImage />
            </div>

            <div className="
                px-5 sm:px-6 md:px-6 lg:col-start-1 lg:row-start-2 lg:px-8
            ">
                <HightLightStrip />
            </div>

            <div className="
                px-5 pb-5 sm:px-6 sm:pb-6 md:px-6 md:pb-6
                lg:col-start-1 lg:row-start-3 lg:px-8 lg:pb-8
            ">
                <ArchiveButton />
            </div>
        </section>
    )
}

export default DurgaPujaSpotLight;