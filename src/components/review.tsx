

const reviewSection = () => {
  return (
      <section className="reviews py-20 bg-[#fbf9ec]  w-full">
        <div className="container lg:max-w-[85%] w-[90%] mx-auto">
          <div className="header items-start flex flex-col lg:gap-6 gap-4">
            <div className="tilted-text font-midnight-semibold  g:text-6xl md:text-5xl text-4xl bg-[#73bc25] -rotate-2 border border-black lg:p-1.5 p-1 rounded-md uppercase">
              reviews
            </div>
            <h1 className="lg:text-6xl font-reckless md:text-5xl w-[87%]  lg:max-w-[77%] selection:bg-[#ffb400]">
              Loved by tea people{" "}
              <em>
                <i>everywhere</i>
              </em>{" "}
              . Here&apos;s what they&apos;re saying.
            </h1>
          </div>
        </div>

        <div className="w-full relative my-20 px-6 max-w-7xl mx-auto">
          <div className="scrollbar-container w-full overflow-x-auto scrollbar-none snap-x snap-mandatory flex">
            <div className="cards flex gap-4 w-full">
              <div className="card cursor-pointer  max-w-full h-[70vh]  lg:basis-[28%] md:basis-[40%] basis-[50%] p-5 flex flex-col gap-4 items-start  shrink-0 bg-[#f5af8b] snap-start border border-black rounded-lg">
                <div className="part-1 text-center w-full h-[75%] pt-8 flex flex-col justify-center items-center gap-4">
                  <p className="wrap-normal text-2xl font-reckless font-medium">
                    “The right amount of spice.”
                  </p>
                  <span className="text-sm  text-neutral-500 font-figtree">
                    Angnelina R.
                  </span>
                </div>
                <div className="part-2 bg-[#e76418] h-[25%] w-full border flex  border-black rounded-lg">
                  <div className="left w-[25%] border-r border-r-black px-2.5 flex items-center justify-center">
                    <img
                      src="/review-1.avif"
                      alt="product review image"
                      className="object-cover w-30 h-15"
                    />
                  </div>
                  <div className="right w-[75%] flex items-center py-3.75 px-3 justify-between">
                    <p className="uppercase selection:bg-[#ffb400] max-w-[55%] leading-3.5 font-roboto text-white text-[12px] ">
                      Organic Mountain High Chai
                    </p>
                    <button className="font-figtree outline-none cursor-pointer  bg-white group inline-flex items-center justify-center border border-black rounded-full py-2 px-3 group">
                      <span className="group-hover:scale-90">Shop</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="card cursor-pointer  max-w-full h-[70vh]  lg:basis-[28%] md:basis-[40%] basis-[50%] p-5 flex flex-col gap-4 items-start   shrink-0 bg-[#abdf73] snap-start border border-black rounded-lg">
                <div className="part-1 text-center w-full h-[75%] pt-8 flex flex-col justify-center items-center gap-4">
                  <p className="wrap-normal text-2xl font-reckless font-medium">
                    “This drink is incredibly refreshing, especially when served
                    over ice. It&apos;s light, crisp, and instantly cooling,
                    making it perfect for a quick refresh any time of day. ”
                  </p>
                  <span className="text-sm  text-neutral-500 font-figtree">
                    Angnelina R.
                  </span>
                </div>
                <div className="part-2  bg-[#73bc25] h-[25%] w-full border flex  border-black rounded-lg">
                  <div className="left w-[25%] border-r border-r-black px-2.5 flex items-center justify-center">
                    <img
                      src="/img-3.png"
                      alt="product review image"
                      className="object-cover w-30 h-15"
                    />
                  </div>
                  <div className="right w-[75%] flex items-center py-3.75 px-3 justify-between">
                    <p className="uppercase selection:bg-[#ffb400] max-w-[55%] leading-3.5 font-roboto text-black text-[12px] ">
                      Organic matcha mint
                    </p>
                    <button className="font-figtree outline-none cursor-pointer  bg-white group inline-flex items-center justify-center border border-black rounded-full py-2 px-3 group">
                      <span className="group-hover:scale-90">Shop</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="card cursor-pointer  max-w-full h-[70vh]  lg:basis-[28%] md:basis-[40%] basis-[50%] p-5 flex flex-col gap-4 items-start   shrink-0 bg-[#fed265] snap-start border border-black rounded-lg">
                <div className="part-1 text-center w-full h-[75%] pt-8 flex flex-col justify-center items-center gap-4">
                  <p className="wrap-normal text-2xl font-reckless font-medium">
                    " “One sip and you can feel the difference—clean energy,
                    rich flavor, and all the good stuff your body loves.
                    Literally liquid GOLD.” "
                  </p>
                  <span className="text-sm  text-neutral-500 font-figtree">
                    Angnelina R.
                  </span>
                </div>
                <div className="part-2 bg-[#ffb400] h-[25%] w-full border flex  border-black rounded-lg">
                  <div className="left w-[25%] border-r border-r-black px-2.5 flex items-center justify-center">
                    <img
                      src="/review-2.avif"
                      alt="product review image"
                      className="object-cover w-30 h-15"
                    />
                  </div>
                  <div className="right w-[75%] flex items-center py-3.75 px-3 justify-between">
                    <p className="uppercase selection:bg-[#ffb400] max-w-[55%] leading-3.5 font-roboto text-black text-[12px] ">
                      two roots golden latte mix
                    </p>
                    <button className="font-figtree outline-none cursor-pointer  bg-white group inline-flex items-center justify-center border border-black rounded-full py-2 px-3 group">
                      <span className="group-hover:scale-90">Shop</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="card cursor-pointer  max-w-full h-[70vh]  lg:basis-[28%] md:basis-[40%] basis-[50%] p-5 flex flex-col gap-4 items-start   shrink-0 bg-[#abdf73] snap-start border border-black rounded-lg">
                <div className="part-1 text-center w-full h-[75%] pt-8 flex flex-col justify-center items-center gap-4">
                  <p className="wrap-normal text-2xl font-reckless font-medium">
                    " “Soo tasty and energizing.” "
                  </p>
                  <span className="text-sm  text-neutral-500 font-figtree">
                    Angnelina R.
                  </span>
                </div>
                <div className="part-2 bg-[#8cc044] h-[25%] w-full border flex  border-black rounded-lg">
                  <div className="left w-[25%] border-r border-r-black px-2.5 flex items-center justify-center">
                    <img
                      src="/review-2.avif"
                      alt="product review image"
                      className="object-cover w-30 h-15"
                    />
                  </div>
                  <div className="right w-[75%] flex items-center py-3.75 px-3 justify-between">
                    <p className="uppercase selection:bg-[#ffb400] max-w-[55%] leading-3.5 font-roboto text-black text-[12px] ">
                      organic trophical green tea
                    </p>
                    <button className="font-figtree outline-none cursor-pointer  bg-white group inline-flex items-center justify-center border border-black rounded-full py-2 px-3 group">
                      <span className="group-hover:scale-90">Shop</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="card cursor-pointer  max-w-full h-[70vh]  lg:basis-[28%] md:basis-[40%] basis-[50%] p-5 flex flex-col gap-4 items-start  shrink-0 bg-[#d9c1e1] snap-start border border-black rounded-lg">
                <div className="part-1 text-center w-full h-[75%] pt-8 flex flex-col justify-center items-center gap-4">
                  <p className="wrap-normal text-2xl font-reckless font-medium">
                    “The perfect start to my day.”
                  </p>
                  <span className="text-sm  text-neutral-500 font-figtree">
                    Angnelina R.
                  </span>
                </div>
                <div className="part-2 bg-[#c690db] h-[25%] w-full border flex  border-black rounded-lg">
                  <div className="left w-[25%] border-r border-r-black px-2.5 flex items-center justify-center">
                    <img
                      src="/review-2.avif"
                      alt="product review image"
                      className="object-cover w-30 h-15"
                    />
                  </div>
                  <div className="right w-[75%] flex items-center py-3.75 px-3 justify-between">
                    <p className="uppercase selection:bg-[#ffb400] max-w-[55%] leading-3.5 font-roboto text-black text-[12px] ">
                      jasmine petal
                    </p>
                    <button className="font-figtree outline-none cursor-pointer  bg-white group inline-flex items-center justify-center border border-black rounded-full py-2 px-3 group">
                      <span className="group-hover:scale-90">Shop</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default reviewSection
