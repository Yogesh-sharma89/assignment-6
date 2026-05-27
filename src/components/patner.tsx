const partnerSection = () => {
  return (
    <section className="w-full grid lg:h-[90svh]  max-md:min-h-screen lg:grid-cols-2  grid-cols-1 lg:grid-rows-1 grid-rows-2">
      <div className="img-container h-full max-md:min-h-120 bg-[url(/cold-tea.webp)] bg-cover bg-center bg-no-repeat"></div>

      <div className="content max-md:max-h-[70vh]  text-white bg-[#2a2857] lg:py-4 py-2  lg:px-14 px-8 flex flex-col lg:items-start items-center max-md:text-center max-md:items-center justify-center lg:gap-10 gap-8">
        <h1 className="font-reckless max-md:text-center selection:bg-[#ffb400] font-medium  lg:w-[80%] lg:text-8xl max-md:max-w-fit md:text-6xl text-5xl">
          Our Cafe & Wholesale Partners
        </h1>
        <p className="font-figtree selection:bg-[#ffb400] font-medium text-xl">
          From local cafés to national  chains, our teas power thousands of
          baristas every day.
        </p>
        <button
          className="bg-white  font-figtree outline-none font-medium  text-lg rounded-full transition-all text-black duration-400 hover:bg-[#2a2857] hover:text-white border border-black shadow-[rgba(50,50,93,0.25)_0px_50px_100px_-20px,rgba(0,0,0,0.3)_0px_30px_60px_-30px]
           py-3 cursor-pointer px-15"
        >
          Learn More
        </button>
      </div>
    </section>
  );
};

export default partnerSection;
