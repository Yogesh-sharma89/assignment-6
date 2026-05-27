const DiscoverSection = () => {
  return (
    <section className="discover py-20 bg-[#fbf9ec]  w-full">
      <div className="container lg:max-w-[85%] w-[90%] mx-auto">
        <div className="header flex items-start  gap-4 md:gap-6 flex-col">
          <div className="tilted-text font-midnight-semibold  lg:text-6xl md:text-5xl text-4xl bg-[#e76418] -rotate-2 border border-black lg:p-1.5 p-1 rounded-md uppercase">
            discover
          </div>
          <h1 className="lg:text-6xl font-reckless text-5xl w-[87%]  lg:max-w-[75%] selection:text-orange-300">
            Let&apos;s find a cup that fits the{" "}
            <em>
              <i>moment</i>
            </em>{" "}
            . What are you searching for?
          </h1>
          <input
            type="text"
            placeholder="Search tea..."
            className="border inline-block mt-4 font-reckless rounded-lg border-black  lg:w-[50%] md:w-[60%] w-[70%] py-4.5 px-6 text-2xl lg:focus:w-[80%]  focus:w-[90%]  focus:outline-2 outline-neutral-500 transition-all duration-200 text-black"
          />
        </div>
        <div className="vibe w-full mt-20">
          <h4 className="uppercase text-[16px]  font-figtree mb-8">
            or explore by vibe...
          </h4>

          <div className="vibes flex w-full flex-wrap gap-2">
            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              A Sweet Treat
            </div>

            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Evening Unwindd
            </div>

            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Focused & Clear
            </div>

            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Caffeine!
            </div>

            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Caffeine Free
            </div>
            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Ceremony-Worthy
            </div>

            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Whole Leaf
            </div>
            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Over Ice
            </div>
            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Lattes
            </div>
            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Black Tea
            </div>
            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              Green Tea
            </div>

            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              A Sweet Treat
            </div>
            <div className="rounded-lg text-3xl font-reckless bg-[#daebff] w-fit py-1.5 px-4 border border-black">
              A Sweet Treat
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverSection;
