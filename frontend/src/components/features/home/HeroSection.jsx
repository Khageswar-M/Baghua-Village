import { Eyebrow, Title, Description } from "./components";

const HeroSection = () => {
  return (
    <section className="
      flex flex-col items-center
      gap-3 sm:gap-4 md:gap-5 lg:gap-6
      w-full
      px-0 sm:px-0 md:px-8
      py-12 sm:py-16 md:py-20 lg:py-24
    ">
      <Eyebrow />
      <Title />
      <Description />
    </section>
  );
};

export default HeroSection;