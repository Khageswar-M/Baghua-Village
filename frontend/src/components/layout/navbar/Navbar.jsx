import { BaghuaSign } from "../logo";
import {BaghuaLogo} from "../logo";
import { TabAndDesktopNav, NavButtons } from "./components";

const Navbar = () => {
  return (
    <header className="flex w-full items-center justify-between bg-on-primary px-4 py-3 shadow">
      <div className="flex items-center gap-2">
        <BaghuaSign spotlight={false} className="w-10 md:w-12 xl:w-14" />
        <BaghuaLogo className="hidden text-xl font-bold md:block xl:text-2xl" />
      </div>

      <TabAndDesktopNav />

      <NavButtons />
    </header>
  );
};

export default Navbar;