const ForestSection = () => {
  return (
    <section className="forest w-full scroll-feature lg:min-h-[265vh] md:min-h-[200vh] min-h-[200vh]    bg-[url(/forest.webp)] bg-cover bg-no-repeat bg-center">
      <div className="moving-circle lg:h-40 h-30 w-full relative animation">
        <img
          src="/tea.svg"
          alt="tea image"
          className="w-40  absolute lg:-top-10 -top-8 right-20"
        />
      </div>

      <div className="top-content text-center my-12 w-full flex flex-col items-center lg:gap-20 md:gap-15 gap-12">
        <div className="tilted-text font-midnight-semibold md:text-6xl text-5xl bg-[#a2c9fc] -rotate-2 border border-black lg:p-1.5 p-1 rounded-md uppercase">
          our origins
        </div>

        <h1 className="font-midnight-medium text-white uppercase leading-[11.5vw] tracking-wide max-w-[50%] lg:text-[14vw] md:text-[13.5vw] text-[12vw]">
          born in colorado
        </h1>
      </div>

      <div className="w-full px-6  lg:mt-40 mt-30 text-center">
        <p className="text-white text-center font-reckless font-medium lg:text-6xl md:text-4xl wrap-normal lg:leading-18 leading-12 text-3xl">
          Our founder, Richard, started Two Leaves and a Bud in pursuit of a
          truly great cup. Two decades later, that same care and curiosity guide
          everything we make.
        </p>
      </div>

      <div className="bottom-content lg:mt-60 mt-40 mb-20 w-full flex flex-col items-center lg:gap-30 gap-20">
        <div className="flex items-center lg:gap-20 gap-12">
          <div className="flex flex-col lg:gap-6 gap-5 text-center items-center">
            <div className="lg:sg:size size-24-28 size-24 rounded-full overflow-hidden">
              <img
                src="/plant-1.svg"
                alt="plant-1 image"
                className="object-cover object-center"
              />
            </div>
            <span className="uppercase selection:bg-orange-400 text-white leading-5 lg:max-w-40 max-w-35   font-medium font-roboto lg:text-base text-sm">
              Quality, Without Pretense
            </span>
          </div>

          <div className="flex flex-col lg:gap-6 gap-5 text-center items-center">
            <div className="lg:size-28 size-24 rounded-full overflow-hidden">
              <img
                src="/plant-2.svg"
                alt="plant-1 image"
                className="object-cover object-center"
              />
            </div>
            <span className="uppercase selection:bg-orange-400 text-white leading-5 lg:max-w-40 max-w-35   font-medium font-roboto lg:text-base text-sm">
              Care for People & Plane
            </span>
          </div>

          <div className="flex flex-col lg:gap-6 gap-5 text-center items-center">
            <div className="lg:size-28 size-24 rounded-full overflow-hidden">
              <img
                src="/plant-3.svg"
                alt="plant-1 image"
                className="object-cover object-center"
              />
            </div>
            <span className="uppercase selection:bg-orange-400 text-white leading-5 lg:max-w-40 max-w-35   font-medium font-roboto lg:text-base text-sm">
              Transparent Sourcing
            </span>
          </div>
        </div>
      </div>

      <div className="w-full flex items-center justify-center mb-30">
        <button className="bg-white font-figtree outline-none font-medium border-none text-lg rounded-full transition-all text-black duration-400 hover:bg-[#2a2857] hover:text-white border border-black py-3 cursor-pointer px-15">
          Our Story
        </button>
      </div>
    </section>
  );
};

export default ForestSection;
