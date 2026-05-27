import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useRef } from "react";

const ChaiMoodSection = () => {
  const scrollref = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: string) => {
    if (scrollref.current) {
      const { clientWidth } = scrollref.current;

      if (direction === "left") {
        scrollref.current.scrollLeft -= clientWidth;
      } else {
        scrollref.current.scrollLeft += clientWidth;
      }
    }
  };

  return (
    <section className="mood w-full bg-[#9f642a] min-h-screen pt-20 pb-10 relative">
      {/* floating image  */}
      <img
        src="/mixing.svg"
        alt="mixing image"
        className="absolute right-16 lg:-top-1/9 md:-top-1/12 -top-10 lg:size-40 size-25 md:size-30"
      />

      <div className="w-full flex flex-col items-center text-center gap-6 ">
        <div className="tilted-text font-midnight-semibold  g:text-6xl md:text-5xl text-4xl bg-[#ffcd98] -rotate-2 max-w-fit border border-black lg:p-1.5 p-1 rounded-md uppercase">
          our lattes
        </div>
        <h1 className="lg:text-7xl uppercase text-white font-medium font-midnight-semibold md:text-6xl text-5xl  selection:text-orange-300">
          Barista Blends for Every Mood
        </h1>
        <p className="font-roboto lg:text-sm text-xs  text-white/90 font-medium uppercase">
          (no trianing required)
        </p>
      </div>

      {/* carousel  */}

      <div className="w-full relative  mt-16 px-6 pb-8 max-w-7xl mx-auto ">
        {/* buttons */}
        <button
          id="prevBtn"
          onClick={() => handleScroll("left")}
          className="inline-flex bg-white hover:bg-black group/btn transition-all duration-200 size-10 absolute z-30 left-10 top-[45%] cursor-pointer -translate-y-1/2 rounded-full border border-black items-center justify-center"
        >
          <ChevronLeftIcon className="size-8 group-hover/btn:text-white text-neutral-600 font-extralight" />
        </button>

        <button
          id="nextBtn"
          onClick={() => handleScroll("right")}
          className="inline-flex bg-white hover:bg-black group/btn transition-all duration-200 size-10 absolute right-10 top-[45%] cursor-pointer  -translate-y-1/2 rounded-full border border-black z-30 items-center justify-center"
        >
          <ChevronRightIcon className="size-8 group-hover/btn:text-white text-neutral-600 font-extralight" />
        </button>

        <div
          className="container rounded-lg h-fit border  border-black w-full overflow-x-auto scrollbar-none snap-x snap-mandatory flex"
          ref={scrollref}
        >
          <div className="w-full relative bg-[#ffcc97] pt-16 snap-start shrink-0  flex max-md:flex-col items-start">
            <div className="img-container max-sm:w-full  w-[50%]  lg:h-100 h-80 relative">
              <img
                src="/chai-1.webp"
                alt="chai image"
                className="h-full  w-auto absolute left-[6%] -top-10"
              />
            </div>
            <div className="content  max-sm:w-full w-[50%] gap-4.5 flex flex-col items-start max-sm:items-center justify-center px-6 pb-4">
              <div className="tilted-text font-midnight-semibold  lg:text-6xl md:text-5xl text-4xl bg-[#f19f55] -rotate-2 border border-black lg:p-1.25 p-1 rounded-md uppercase">
                nice
              </div>
              <h1 className="lg:text-6xl max-sm:text-center  font-reckless text-5xl w-[70%]  lg:max-w-[50%] selection:bg-orange-300">
                Chai Latte Mix
              </h1>
              <p className="font-figtree max-sm:text-center text-sm max-w-[70%]">
                Our Nice Chai is a not too sweet, not too spicy, powdered latte
                mix meant for making tea lattes simple.
              </p>

              <button
                className="bg-white  font-figtree outline-none font-medium  text-base rounded-full transition-all text-black duration-400 hover:bg-[#2a2857] hover:text-white border border-black shadow-[rgba(50,50,93,0.25)_0px_50px_100px_-20px,rgba(0,0,0,0.3)_0px_30px_60px_-30px]
                 py-2.5 cursor-pointer px-8"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="w-full relative pt-16 snap-start shrink-0 bg-[#c0e571]  flex max-md:flex-col items-start">
            <div className="img-container  w-[50%] lg:h-100 relative">
              <img
                src="/chai-2.webp"
                alt="chai image"
                className="h-full  w-auto absolute left-[6%] -top-10"
              />
            </div>
            <div className="content w-[50%] gap-4.5 flex flex-col items-start justify-center px-6 pb-4">
              <div className="tilted-text font-midnight-semibold  lg:text-6xl md:text-5xl text-4xl bg-[#88bf14] -rotate-2 border border-black lg:p-1.25 p-1 rounded-md uppercase">
                nice
              </div>
              <h1 className="lg:text-6xl  font-reckless text-5xl w-[70%]  lg:max-w-[50%] selection:bg-orange-300">
                Matcha Latte Mix
              </h1>
              <p className="font-figtree text-sm max-w-[70%]">
                A mix of finely ground green tea and just enough sweetness to
                blend into delicious matcha lattes or smoothies
              </p>

              <button
                className="bg-white  font-figtree outline-none font-medium  text-base rounded-full transition-all text-black duration-400 hover:bg-[#2a2857] hover:text-white border border-black shadow-[rgba(50,50,93,0.25)_0px_50px_100px_-20px,rgba(0,0,0,0.3)_0px_30px_60px_-30px]
                 py-2.5 cursor-pointer px-8"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="w-full relative bg-[#fed265] pt-16 snap-start shrink-0  flex max-md:flex-col   items-start">
            <div className="img-container  w-[50%] lg:h-100 relative">
              <img
                src="/chai-3.webp"
                alt="chai image"
                className="h-full  w-auto absolute left-[6%] -top-10"
              />
            </div>
            <div className="content w-[50%] gap-4.5 flex flex-col items-start justify-center px-6 pb-4">
              <div className="tilted-text font-midnight-semibold  lg:text-6xl md:text-5xl text-4xl bg-[#ffb400] -rotate-2 border border-black lg:p-1.25 p-1 rounded-md uppercase">
                two roots
              </div>
              <h1 className="lg:text-6xl  font-reckless text-5xl w-[70%]  lg:max-w-[50%] selection:bg-orange-300">
                Golden Latte
              </h1>
              <p className="font-figtree text-sm max-w-[70%]">
                Naturally caffeine-free blend of spice and sweetness for making
                golden lattes simple. Only 6 grams of sugar per serving makes
                this spicy and sweet treat totally satisfying.
              </p>

              <button
                className="bg-white  font-figtree outline-none font-medium  text-base rounded-full transition-all text-black duration-400 hover:bg-[#2a2857] hover:text-white border border-black shadow-[rgba(50,50,93,0.25)_0px_50px_100px_-20px,rgba(0,0,0,0.3)_0px_30px_60px_-30px]
                 py-2.5 cursor-pointer px-8"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChaiMoodSection;
