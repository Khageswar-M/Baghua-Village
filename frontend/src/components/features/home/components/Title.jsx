const Title = () => {
  return (
    <h1
      className="
        text-center
        font-display
        font-semibold

        text-4xl sm:text-5xl md:text-7xl lg:text-9xl

        leading-[1.15] lg:leading-[1.05]
        tracking-[-0.035em]

        text-foreground
        antialiased
      "
    >
      <span className="block whitespace-nowrap">
        Where Every Year,
      </span>

      <span className="block whitespace-nowrap">
        <span className="text-primary italic">
          Home
        </span>
        {" "}Calls Us Back
      </span>
    </h1>
  );
};

export default Title;