const OrangeSection = () => {
  return (
    <section className="w-full overflow-hidden max-sm:h-[80vh]  relative md:min-h-[110vh] border border-black ">
      <img
        src="/orange.webp"
        alt="orange tea image"
        className="absolute w-full h-full object-cover obect-center img-floating"
      />

      <div className="card bg-[#f26412] absolute top-1/2 lg:w-100 w-90  -translate-y-1/2 max-sm:left-6 left-12 lg:pt-30 lg:pb-15 lg:pr-20 lg:pl-15 pt-20 pb-10 pr-15 pl-11 max-sm:h-[80%] lg:h-[90vh] my-auto border border-black rounded-lg flex flex-col justify-between items-start">
        <h1 className="font-reckless text-left text-white lg:text-6xl text-5xl">
          Great Tea. In Good Company
        </h1>
        <button className="bg-white font-figtree outline-none font-medium  text-base rounded-full transition-all text-black duration-400 hover:bg-[#2a2857] hover:text-white border border-black py-2.5 cursor-pointer px-12">
          About us
        </button>
      </div>
    </section>
  );
};

export default OrangeSection;
