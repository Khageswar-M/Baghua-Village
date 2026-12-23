import { BaghuaLogo, BaghuaSign } from "../logo";
import { TabAndDesktopNav } from "./components";

const Navbar = () => {
  return (
    <nav
      className="w-full bg-on-primary px-4 py-3 rounded-full mt-5 shadow flex flex-row items-center justify-between"
    >

      {/* Left */}
      <div className="flex flex-row gap-2 items-center">
        <BaghuaSign spotlight={false} className="w-10 md:w-12 xl:w-14"/>
        <BaghuaLogo className="text-sm md:text-xl xl:text-2xl font-bold"/>
      </div>

      {/* Middle */}
      <div>
        <TabAndDesktopNav/>
      </div>

      {/* Right */}
      <div>
        
      </div>
    </nav>
  )
}

export default Navbar