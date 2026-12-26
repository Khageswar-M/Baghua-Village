import { Sparkles, Dot } from "lucide-react";

const Eyebrow = () => {
  return (
    <div className="inline-flex max-w-full flex-nowrap items-center justify-center gap-1 sm:gap-2 rounded-full bg-secondary-container px-2.5 py-1 sm:px-4 sm:py-1.5">
      {/* <Sparkles className="h-3 w-3 shrink-0 sm:h-4 sm:w-4 md:h-5 md:w-5" /> */}
      <img src="/svg/temple-svgrepo-com.svg" alt="Icon description" className="h-3 w-3 shrink-0 sm:h-4 sm:w-4 md:h-5 md:w-5"/>
      <p className="flex flex-nowrap items-center whitespace-nowrap text-[10px] min-[400px]:text-[11px] sm:text-xs md:text-sm font-semibold leading-none tracking-tight sm:tracking-normal">
        <span>Baghua Sarbajanina Durga Puja</span>
        <Dot className="h-3.5 w-3.5 shrink-0 sm:h-5 sm:w-5 -mx-0.5 sm:-mx-1" />
        <span>Est. 1985</span>
      </p>
    </div>
  );
};

export default Eyebrow;