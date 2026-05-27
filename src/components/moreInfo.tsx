const MoreInfo = () => {
  return (
    <section className="w-full bg-[#c1dbff] min-h-screen pb-10 border-t border-t-black max-sm:px-5 pt-20 px-10">
      <div className="top-content lg:w-[70%] w-full max-sm:flex-col  mx-auto flex items-start md:gap-40">
        <div className="left md:w-[50%]  flex flex-col justify-start items-start gap-4">
          <h2 className="font-midnight-semibold text-3xl font-medium uppercase">
            steep with us
          </h2>
          <p className="font-reckless lg:leading-6.5 leading-5.5  lg:text-2xl text-xl text-neutral-800 font-light">
            Get news stories, brewing tips, and special offers straight to your
            inbox.
          </p>
          <div className="subscribe flex max-sm:flex-col max-sm:items-start items-center gap-4">
            <input
              type="text"
              placeholder="name@example.com"
              className="border border-black inline-block lg:w-70 md:w-55  max-sm:w-75 bg-white/90 rounded-lg text-sm px-2 py-2 flex-1 focus:outline-1 focus:outline-black"
            />
            <button className="text-sm inline-block rounded-full cursor-pointer transition-all duration-200 py-2 px-8 text-white bg-[#2a2857] border border-black hover:text-black hover:bg-amber-400 font-figtree">
              Submit
            </button>
          </div>
        </div>
        <div className="right  max-sm:mt-8 md:w-[50%] md:self-end-safe flex items-center gap-2.5">
          <div className="circle size-9 cursor-pointer transition-all duration-200 hover:bg-white hover:scale-95 rounded-full border border-black bg-transparent flex items-center justify-center">
            <i className="ri-facebook-circle-fill text-2xl"></i>
          </div>
          <div className="circle size-9 cursor-pointer transition-all duration-200 hover:bg-white hover:scale-95 rounded-full border border-black bg-transparent flex items-center justify-center">
            <i className="ri-instagram-fill text-2xl"></i>
          </div>
          <div className="circle size-9 cursor-pointer transition-all duration-200 hover:bg-white hover:scale-95 rounded-full border border-black bg-transparent flex items-center justify-center">
            <i className="ri-linkedin-box-fill text-2xl"></i>
          </div>
        </div>
      </div>

      <div className="bottom mt-10 rounded-lg w-full bg-[#2a2857] pt-6 pb-10 px-6 flex items-start gap-16 flex-wrap">
        <div className="flex flex-col w-fit gap-2">
          <h3 className="font-reckless font-medium text-xl text-white">
            Tea Varieties
          </h3>
          <div className="links flex flex-col items-start">
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
              Whole leaf tea Sachets
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
              Pure matcha
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
              Tea Lattes
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
              Iced tea
            </a>
          </div>
        </div>

        <div className="flex flex-col w-fit gap-2">
          <h3 className="font-reckless font-medium text-xl text-white">
            Collections
          </h3>
          <div className="links flex flex-col items-start">
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Matcha
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
              Chai
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Organic Tea
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Black Tea
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
            Green tea
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Herbal tea
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Caffine-Free
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
            Gift & Samplers
            </a>
          </div>
        </div>


        <div className="flex flex-col w-fit gap-2">
          <h3 className="font-reckless font-medium text-xl text-white">
            Lattes
          </h3>
          <div className="links flex flex-col items-start">
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
            Nice Matcha
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
              Barista Matcha
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Nice Chai
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             barista Chai
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Two roots Golden Latte
            </a>
          </div>
        </div>

        <div className="flex flex-col w-fit gap-2">
          <h3 className="font-reckless font-medium text-xl text-white">
            Learn
          </h3>
          <div className="links flex flex-col items-start">
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
          Our Story
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
            Our Spirit
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             FAQ
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Reviews
            </a>
          </div>
        </div>

        <div className="flex flex-col w-fit gap-2">
          <h3 className="font-reckless font-medium text-xl text-white">
            Tea Journal
          </h3>
          <div className="links flex flex-col items-start">
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
           All Articles
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
           Tea 101
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Reciepes
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Sustainability
            </a>
          </div>
        </div>

        
        <div className="flex flex-col w-fit gap-2">
          <h3 className="font-reckless font-medium text-xl text-white">
            Support
          </h3>
          <div className="links flex flex-col items-start">
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
         Contact
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
           My Account
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Loyal-Tea
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Shipping & Returns
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Privacy Policy
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
            Terms & Conditions
            </a>
          </div>
        </div>


        <div className="flex flex-col w-fit gap-2">
          <h3 className="font-reckless font-medium text-xl text-white">
            Cafe & Wholesale Patners
          </h3>
          <div className="links flex flex-col items-start">
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
          Cafe & Wholesale Patners
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
          Wholesale Login
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
            Product & Media Files
            </a>
            <a
              href="#"
              className="bottom-link font-figtree text-sm font-medium text-[#7a7a95]"
            >
             Display & Starter Kits
            </a>
          </div>
        </div>


      </div>
    </section>
  );
};

export default MoreInfo;
