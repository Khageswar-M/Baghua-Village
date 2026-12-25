import { useCallback, useState } from "react";
import { Eyebrow, Title, Description } from "./components";

const HeroSection = () => {
  const [titleDone, setTitleDone] = useState(false);

  const handleTitleComplete = useCallback(() => {
    setTitleDone(true);
  }, []);

  return (
    <section
      className="
        flex flex-col items-center
        gap-3 sm:gap-4 md:gap-5 lg:gap-6
        w-full
        px-0 sm:px-0 md:px-8
        py-10 sm:py-11 md:py-12 lg:py-13
      "
    >
      <Eyebrow />
      <Title onComplete={handleTitleComplete} />
      <Description play={titleDone} />
    </section>
  );
};

export default HeroSection;