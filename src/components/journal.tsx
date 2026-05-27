import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useRef } from "react";

const Journal = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: string) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;

      const scrollbaleWidth = clientWidth * 0.8;

      scrollRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollbaleWidth
            : scrollLeft + scrollbaleWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="journal w-full min-h-fit bg-[#fbf9ec] py-20">
      <div className="top-content  flex flex-col lg:max-w-[75%] md:max-w-[80%] w-[90%]  mx-auto items-start gap-8">
        <div className="tilted-text font-midnight-semibold select-none  lg:text-6xl md:text-5xl text-4xl bg-[#e76418] -rotate-2 border border-black lg:p-1.5 p-1 rounded-md uppercase">
          journal
        </div>
        <h1 className="lg:text-6xl font-reckless md:text-5xl text-4xl lg:w-[98%] max-sm:w-[85%] selection:bg-orange-300">
          A community steeped in{" "}
          <em>
            <i>curiosity</i>
          </em>{" "}
          . Explore recipes, culture, and everyday tea wisdom
        </h1>
      </div>

      {/* carousel  */}

      <div className="carousel-wrapper w-full relative px-4 mt-20 mb-10 max-w-7xl mx-auto">
        <button
          id="prevBtn"
          onClick={() => handleScroll("left")}
          className="inline-flex bg-white hover:bg-black group/btn transition-all duration-200 size-10 absolute z-30 left-5 top-[50%] cursor-pointer -translate-y-1/2 rounded-full border border-black items-center justify-center"
        >
          <ChevronLeftIcon className="size-8 group-hover/btn:text-white text-neutral-600 font-extralight" />
        </button>

        <button
          id="nextBtn"
          onClick={() => handleScroll("right")}
          className="inline-flex bg-white hover:bg-black group/btn transition-all duration-200 size-10 absolute right-6 top-[50%] cursor-pointer  -translate-y-1/2 rounded-full border border-black z-30 items-center justify-center"
        >
          <ChevronRightIcon className="size-8 group-hover/btn:text-white text-neutral-600 font-extralight" />
        </button>

        <div
          className="carousel-container cursor-pointer w-full  mx-auto flex overflow-x-auto scrollbar-none snap-x snap-mandatory"
          ref={scrollRef}
        >
          <div className="cards w-full flex lg:gap-6 gap-4">
            <div className="card overflow-hidden h-[64vh] border border-black rounded-lg shrink-0 snap-start lg:basis-[30%] md:basis-[40%] sm:basis-[50%] basis-full">
              <div className="img-container relative overflow-hidden group w-full h-[85%]  bg-[#2a2857]">
                <img
                  src="/journal-1.svg"
                  alt="chai journal image"
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-all duration-100"
                />
                <div className="badge absolute z-10 top-4 left-5 tracking-wide text-lg py-[0.4px] px-1 border border-black uppercase font-midnight-semibold bg-white text-center rounded-md">
                  receipe
                </div>
              </div>
              <div className="content border-t h-[15%] border-t-black bg-[#c1dbff] px-4 pt-4 pb-4 flex items-start">
                <span className="font-roboto  inline-block whitespace-nowrap uppercase lg:text-base text-xs ">
                  London Fog Earl Grey Latte
                </span>
              </div>
            </div>

            <div className="card overflow-hidden h-[64vh] border border-black rounded-lg shrink-0 snap-start lg:basis-[30%] md:basis-[40%] sm:basis-[50%] basis-full">
              <div className="img-container relative overflow-hidden group w-full h-[85%]">
                <img
                  src="/journal-2.webp"
                  alt="chai journal image"
                  className="w-full h-full object-cover object-center  group-hover:scale-105 transition-all duration-100"
                />
                <div className="badge absolute z-10 top-4 left-5 tracking-wide text-lg py-[0.4px] px-1 border border-black uppercase font-midnight-semibold bg-white text-center rounded-md">
                  caffine
                </div>
              </div>
              <div className="content border-t h-[15%] border-t-black bg-[#c1dbff] px-4 pt-4 pb-4 flex items-start">
                <span className="font-roboto inline-block uppercase lg:text-base text-xs ">
                  Nice Matcha drinks to delight!
                </span>
              </div>
            </div>

            <div className="card overflow-hidden h-[64vh] border border-black rounded-lg shrink-0 snap-start lg:basis-[30%] md:basis-[40%] sm:basis-[50%] basis-full">
              <div className="img-container relative overflow-hidden group w-full h-[85%]">
                <img
                  src="/journal-3.webp"
                  alt="chai journal image"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-100"
                />
                <div className="badge absolute z-10 top-4 left-5 tracking-wide text-lg py-[0.4px] px-1 border border-black uppercase font-midnight-semibold bg-white text-center rounded-md">
                  matcha
                </div>
              </div>
              <div className="content border-t h-[15%] border-t-black bg-[#c1dbff] px-4 pt-4 pb-4 flex items-start">
                <span className="font-roboto inline-block uppercase lg:text-base text-xs ">
                  "Nice" Iced Matcha Latte
                </span>
              </div>
            </div>

            <div className="card overflow-hidden h-[64vh] border border-black rounded-lg shrink-0 snap-start lg:basis-[30%] md:basis-[40%] sm:basis-[50%] basis-full">
              <div className="img-container relative overflow-hidden group w-full h-[85%]">
                <img
                  src="/journal-4.svg"
                  alt="chai journal image"
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-all duration-100"
                />
                <div className="badge absolute z-10 top-4 left-5 tracking-wide text-lg py-[0.4px] px-1 border border-black uppercase font-midnight-semibold bg-white text-center rounded-md">
                  matcha
                </div>
              </div>
              <div className="content border-t h-[15%] border-t-black bg-[#c1dbff] px-4 pt-4 pb-4 flex items-start">
                <span className="font-roboto inline-block uppercase lg:text-base text-xs ">
                  matcha energy balls
                </span>
              </div>
            </div>

            <div className="card overflow-hidden h-[64vh] border border-black rounded-lg shrink-0 snap-start lg:basis-[30%] md:basis-[40%] sm:basis-[50%] basis-full">
              <div className="img-container relative overflow-hidden group w-full h-[85%]">
                <img
                  src="/journal-5.svg"
                  alt="chai journal image"
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-all duration-100"
                />
                <div className="badge absolute z-10 top-4 left-5 tracking-wide text-lg py-[0.4px] px-1 border border-black uppercase font-midnight-semibold bg-white text-center rounded-md">
                  tea 101
                </div>
              </div>
              <div className="content border-t h-[15%] border-t-black bg-[#c1dbff] px-4 pt-4 pb-4 flex items-start">
                <span className="font-roboto inline-block uppercase lg:text-base text-xs ">
                  5 reasons to choose oraganic teas
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full mt-20 flex items-center justify-center">
        <button className="bg-[#2a2857] font-figtree outline-none font-medium text-lg text-white rounded-full transition-all duration-400 hover:bg-white hover:text-black border border-black py-3 cursor-pointer px-15">
          Explore All Teas
        </button>
      </div>

    </section>
  );
};

export default Journal;
