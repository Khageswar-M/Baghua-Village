import { Eyebrow, Title } from "./components";

const HeroSection = () => {
  return (
    <section className="flex flex-col items-center px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:py-24">
      <Eyebrow />
      <Title />
    </section>
  );
};

export default HeroSection;