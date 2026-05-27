import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import PartnerSection from "./components/patner";
import ForestSection from "./components/forest";
import DiscoverSection from "./components/discover";
import ReviewSection from "./components/review";
import ChaiMoodSection from "./components/chaiMood";
import Journal from "./components/journal";
import OrangeSection from "./components/orangeSection";
import MoreInfo from "./components/moreInfo";
import Footer from "./components/footer";

const App = () => {
  const [isScrolled, setIsScrolled] = useState(true);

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

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="w-full h-full min-h-screen scroll-smooth scrollbar-none">
      <div className="top-banner w-full  bg-[#2a2857] font-medium font-roboto py-2 text-center uppercase text-sm text-white">
        free us shipping for order above 75$
      </div>

      <nav
        className={`z-999 w-full fixed  top-0 left-0
        ${isScrolled ? "" : "p-4 "}
         `}
      >
        <div
          className={`  px-4 mx-auto  ${isScrolled ? "w-full py-2.5 mt-0" : "lg:max-w-6xl mt-12 xl:max-w-340 py-2.5 rounded-lg"} relative  flex items-center justify-between transition-all duration-500 ease-in-out border border-black bg-[#fffefa]`}
        >
          <i className="ri-menu-2-fill lg:hidden block text-4xl"></i>
          <div className="left hidden mr-auto  lg:w-[40%] xl:w-[30%] font-reckless lg:flex items-center md:gap-4.5 lg:gap-6">
            <a href="#" className="inline-block relative">
              <div className="nav-link flex items-center gap-1.5 text-base md:text-lg lg:text-2xl font-light">
                <span>Shop</span>
                <div className="circle size-3.5 rounded-full border border-black flex items-center justify-center bg-[#c1dbff]">
                  <i className="ri-arrow-down-s-line text-sm mt-0.5"></i>
                </div>
              </div>
            </a>
            <a href="#" className="inline-block relative">
              <div className="nav-link flex items-center gap-1.5 text-base md:text-lg lg:text-2xl font-light">
                <span>Learn</span>
                <div className="circle size-3.5 rounded-full border border-black flex items-center justify-center bg-[#c1dbff]">
                  <i className="ri-arrow-down-s-line text-sm mt-0.5"></i>
                </div>
              </div>
            </a>
            <a href="#" className="inline-block relative">
              <div className="nav-link flex items-center gap-1.5 text-base md:text-lg lg:text-2xl font-light">
                <span>Reviews</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 23"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.9812 0.5L15.2477 8.06787L23.457 8.83867L17.269 14.2882L19.0747 22.3304L11.9812 18.1314L4.88764 22.3304L6.68798 14.2882L0.5 8.83867L8.70931 8.06787L11.9812 0.5Z"
                    fill="#FFB500"
                    stroke="#201C1A"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M14.3623 15.9253C14.0301 16.2301 13.25 16.7223 11.9679 16.7223C10.6858 16.7224 9.64455 15.8909 9.64453 15.4546"
                    stroke="#201C1A"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M9.75832 14.9543C9.75832 14.9543 9.7335 15.2344 9.55474 15.5289C9.37597 15.8235 9.20904 16.0181 9.20904 16.0181"
                    stroke="#201C1A"
                    strokeLinecap="round"
                  ></path>
                  <path
                    d="M7.38728 11.2923C7.38724 10.5121 8.15647 9.87959 9.10445 9.87954C10.0524 9.87949 10.8217 10.5119 10.8218 11.2921"
                    stroke="#201C1A"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M13.1138 11.292C13.1138 10.5118 13.883 9.87932 14.831 9.87927C15.779 9.87922 16.5483 10.5116 16.5483 11.2918"
                    stroke="#201C1A"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <ellipse
                    cx="9.05864"
                    cy="10.9366"
                    rx="2.0737"
                    ry="1.33229"
                    fill="#201C1A"
                  ></ellipse>
                  <ellipse
                    cx="14.8765"
                    cy="10.9363"
                    rx="2.0737"
                    ry="1.33229"
                    fill="#201C1A"
                  ></ellipse>
                  <path
                    d="M10.6392 10.9088L13.1859 10.9087"
                    stroke="#201C1A"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
            </a>
          </div>
          <div className="center absolute top-1/2 left-1/2 -translate-1/2">
            <a href="#" className="block">
              <img src="/logo.svg" alt="Logo" className="object-cover w-auto" />
            </a>
          </div>
          <div className="right ml-auto font-roboto  flex items-center gap-4 xl:gap-6">
            <div className="right-links lg:flex hidden items-center gap-4.5">
              <a
                href="#"
                className="block nav-link font-medium text-[#34322f] text-xs xl:text-sm uppercase tracking-wide"
              >
                my account
              </a>
              <a
                href="#"
                className="block nav-link font-medium text-[#34322f] text-xs xl:text-sm uppercase tracking-wide"
              >
                cafe & wholesale partners
              </a>
              <a
                href="#"
                className="block nav-link font-medium text-[#34322f] text-xs xl:text-sm uppercase tracking-wide"
              >
                tea journal
              </a>
            </div>
            <div className="cart  cursor-pointer relative group">
              <svg
                width="22"
                height="31"
                viewBox="0 0 22 31"
                fill="none"
                className="relative group-hover:scale-90 transition-all duration-100"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21.5 10V24.5C21.5 27.5376 19.0376 30 16 30H6C2.96243 30 0.5 27.5376 0.5 24.5V10H21.5Z"
                  stroke="#201C1A"
                ></path>
                <path
                  d="M5 9.5V6.5C5 3.18629 7.68629 0.5 11 0.5C14.3137 0.5 17 3.18629 17 6.5V9.5"
                  stroke="#201C1A"
                ></path>
              </svg>
              <div className="badge absolute top-2 -right-1 size-4 rounded-full flex items-center justify-center bg-amber-400 border text-xs text-black border-black">
                0
              </div>
            </div>
          </div>
        </div>
      </nav>

      <section className="hero-section  border-b border-black cursor-grab flex items-end-safe py-4 pb-5 px-3 bg-[url(/hero2.webp)] w-full h-[90vh] bg-cover bg-top bg-no-repeat">
        <div className="main-content w-full lg:text-left text-center  font-reckless py-2 px-4 text-white">
          <h1 className="lg:text-6xl lg:max-w-[35%] selection:bg-orange-400  mb-4  font-medium md:text-5xl  text-5xl">
            A cup that fits the moment.
          </h1>
          <p className="font-figtree font-medium mb-4 leading-5 text-base lg:max-w-[40%]">
            From compostable whole leaf tea sachets and iced tea to tea lattes
            and matcha, we’ve got something for everyone.
          </p>
          <button className="bg-[#2a2857] font-figtree outline-none font-medium border-none text-lg rounded-full transition-all duration-400 hover:bg-white hover:text-black hover:border hover:border-black py-3 cursor-pointer px-15">
            Shop Now
          </button>
        </div>
      </section>

      <section className="products border-b border-b-black w-full py-20 bg-[#fbf9ec]">
        <div className="heading font-reckless w-full text-center">
          <h1 className="lg:text-6xl md:text-5xl text-4xl  text-black font-medium max-w-[80%] lg:max-w-[60%] mx-auto">
            A{" "}
            <i>
              <em>greate</em>
            </i>{" "}
            cup starts with a careful pluck - the top two leaves and bud.{" "}
          </h1>

          <div className="product w-full mt-15 md:mt-20 lg:mt-25">
            <div className="heading text-center font-midnight-semibold  lg:text-6xl md:text-5xl text-4xl flex items-center justify-center">
              <div className="tilted-text bg-[#daaeeb] -rotate-2 border border-black p-1.5 rounded-md uppercase">
                best sellers
              </div>
            </div>
            <div className="carousel-wrapper  my-14 w-full  relative max-w-7xl mx-auto px-4">
              <button
                id="prevBtn"
                onClick={() => handleScroll("left")}
                className="inline-flex bg-white hover:bg-black group/btn transition-all duration-200 size-10 absolute z-30 left-2 top-[40%] cursor-pointer -translate-y-1/2 rounded-full border border-black items-center justify-center"
              >
                <ChevronLeftIcon className="size-8 group-hover/btn:text-white text-neutral-600 font-extralight" />
              </button>

              <button
                id="nextBtn"
                onClick={() => handleScroll("right")}
                className="inline-flex bg-white hover:bg-black group/btn transition-all duration-200 size-10 absolute right-1 top-[40%] cursor-pointer  -translate-y-1/2 rounded-full border border-black z-30 items-center justify-center"
              >
                <ChevronRightIcon className="size-8 group-hover/btn:text-white text-neutral-600 font-extralight" />
              </button>

              <div
                className="scroll-container overflow-x-auto flex scrollbar-none snap-x snap-mandatory"
                ref={scrollRef}
              >
                <div className="cards flex lg:gap-6 gap-4 pb-4">
                  <div className="card cursor-pointer shrink-0 snap-start max-w-full lg:w-[30%] md:w-[40%] w-[50%] h-[72vh]">
                    <div className="part-1 relative group/relative transition-all duration-100 h-[70%] overflow-hidden border border-black rounded-md bg-[#c1ee91]">
                      <div className="img-container  relative w-full h-full flex items-center justify-center">
                        <img
                          src="/img-1.png"
                          alt="card image 1"
                          className="object-cover object-center group-hover/relative:scale-105"
                        />
                      </div>
                      <div className="content absolute flex flex-col justify-between inset-0 w-full h-full z-10 py-4 px-2.5">
                        <div className="flex items-center justify-between">
                          <h2 className="uppercase rounded-md bg-white font-midnight-semibold  text-lg inline-block py-0.4 px-1 border border-black">
                            tea scahets
                          </h2>

                          <div className="rating font-figtree flex items-center gap-1">
                            <i className="ri-star-s-fill text-xs text-neutral-700"></i>
                            <span className="text-xs text-neutral-700">
                              4.71 (84)
                            </span>
                          </div>
                        </div>
                        <div className="add w-full mt-auto flex items-center justify-end">
                          <div className="bg-white group hover:bg-black font-figtree rounded-md border border-black px-2 transition-all duration-200 cursor-pointer flex flex-col items-center">
                            <i className="ri-add-line text-black group-hover:text-white -mb-1"></i>
                            <span className="text-black group-hover:text-white text-sm">
                              Add
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="part-2 text-left px-1 mt-3 mb-1 w-full overflow-clip text-ellipsis">
                      <h3 className="wrap-break-word text-2xl mb-2.5 font-reckless text-ellipsis ">
                        Organic Tropical Green Tea
                      </h3>
                      <p className="max-w-fit mb-2 font-figtree text-xs lg:text-sm font-medium ">
                        From $19.55
                      </p>
                      <p className="wrap-break-word font-figtree text-neutral-700 text-ellipsis w-full text-xs lg:text-sm ">
                        Our Organic Tropical Green is a fruity and fun take on a
                        classic green tea.
                      </p>
                    </div>
                  </div>

                  <div className="card cursor-pointer shrink-0 snap-start max-w-full lg:w-[30%] md:w-[40%] w-[50%] h-[72vh]">
                    <div className="part-1 relative group/relative h-[70%] overflow-hidden border border-black rounded-md bg-[#fed883]">
                      <div className="img-container relative w-full h-full flex items-center justify-center">
                        <img
                          src="/img-2.png"
                          alt="card image 1"
                          className="object-cover object-center group-hover/relative:scale-105"
                        />
                      </div>
                      <div className="content absolute flex flex-col justify-between inset-0 w-full h-full z-10 py-4 px-2.5">
                        <div className="flex items-center justify-between">
                          <h2 className="uppercase rounded-md bg-white font-midnight-semibold  text-lg lg:text-xl inline-block py-0.4 px-1 border border-black">
                            gits & samplers
                          </h2>

                          <div className="rating font-figtree flex items-center gap-1">
                            <i className="ri-star-s-fill text-xs text-neutral-700"></i>
                            <span className="text-xs text-neutral-700">
                              4.71 (84)
                            </span>
                          </div>
                        </div>
                        <div className="add w-full mt-auto flex items-center justify-end">
                          <div className="bg-white group hover:bg-black font-figtree rounded-md border border-black px-2 transition-all duration-200 cursor-pointer flex flex-col items-center">
                            <i className="ri-add-line text-black group-hover:text-white -mb-1"></i>
                            <span className="text-black group-hover:text-white text-sm">
                              Add
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="part-2 text-left px-1 mt-3 mb-1 w-full overflow-clip text-ellipsis">
                      <h3 className="wrap-break-word text-2xl mb-2.5 font-reckless text-ellipsis ">
                        Organic Tropical Green Tea
                      </h3>
                      <p className="max-w-fit mb-2 font-figtree text-xs lg:text-sm font-medium ">
                        From $19.55
                      </p>
                      <p className="wrap-break-word font-figtree text-neutral-700 text-ellipsis w-full text-xs lg:text-sm ">
                        Our Organic Tropical Green is a fruity and fun take on a
                        classic green tea.
                      </p>
                    </div>
                  </div>

                  <div className="card cursor-pointer shrink-0 snap-start max-w-full lg:w-[30%] md:w-[40%] w-[50%] h-[72vh]">
                    <div className="part-1 relative group/relative h-[70%] overflow-hidden border border-black rounded-md bg-[#b0e8c1]">
                      <div className="img-container relative w-full h-full flex items-center justify-center">
                        <img
                          src="/img-3.png"
                          alt="card image 1"
                          className="object-cover object-center group-hover/relative:scale-105"
                        />
                      </div>
                      <div className="content absolute flex flex-col justify-between inset-0 w-full h-full z-10 py-4 px-2.5">
                        <div className="flex items-center justify-between">
                          <h2 className="uppercase rounded-md bg-white font-midnight-semibold  text-lg inline-block py-0.4 px-1 border border-black">
                            naked scahets
                          </h2>

                          <div className="rating font-figtree flex items-center gap-1">
                            <i className="ri-star-s-fill text-xs text-neutral-700"></i>
                            <span className="text-xs text-neutral-700">
                              4.71 (84)
                            </span>
                          </div>
                        </div>
                        <div className="add w-full mt-auto flex items-center justify-end">
                          <div className="bg-white group hover:bg-black font-figtree rounded-md border border-black px-2 transition-all duration-200 cursor-pointer flex flex-col items-center">
                            <i className="ri-add-line text-black group-hover:text-white -mb-1"></i>
                            <span className="text-black group-hover:text-white text-sm">
                              Add
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="part-2 text-left px-1 mt-3 mb-1 w-full overflow-clip text-ellipsis">
                      <h3 className="wrap-break-word text-2xl mb-2.5 font-reckless text-ellipsis ">
                        Organic Tropical Green Tea
                      </h3>
                      <p className="max-w-fit mb-2 font-figtree text-xs lg:text-sm font-medium ">
                        From $19.55
                      </p>
                      <p className="wrap-break-word font-figtree text-neutral-700 text-ellipsis w-full text-xs lg:text-sm ">
                        Our Organic Tropical Green is a fruity and fun take on a
                        classic green tea.
                      </p>
                    </div>
                  </div>

                  <div className="card cursor-pointer shrink-0 snap-start max-w-full lg:w-[30%] md:w-[40%] w-[50%] h-[72vh]">
                    <div className="part-1 relative group/relative h-[70%] overflow-hidden border border-black rounded-md bg-[#fed883]">
                      <div className="img-container relative w-full h-full flex items-center justify-center">
                        <img
                          src="/img-2.png"
                          alt="card image 1"
                          className="object-cover object-center group-hover/relative:scale-105"
                        />
                      </div>
                      <div className="content absolute flex flex-col justify-between inset-0 w-full h-full z-10 py-4 px-2.5">
                        <div className="flex items-center justify-between">
                          <h2 className="uppercase rounded-md bg-white font-midnight-semibold  text-lg lg:text-xl inline-block py-0.4 px-1 border border-black">
                            gits & samplers
                          </h2>

                          <div className="rating font-figtree flex items-center gap-1">
                            <i className="ri-star-s-fill text-xs text-neutral-700"></i>
                            <span className="text-xs text-neutral-700">
                              4.71 (84)
                            </span>
                          </div>
                        </div>
                        <div className="add w-full mt-auto flex items-center justify-end">
                          <div className="bg-white group hover:bg-black font-figtree rounded-md border border-black px-2 transition-all duration-200 cursor-pointer flex flex-col items-center">
                            <i className="ri-add-line text-black group-hover:text-white -mb-1"></i>
                            <span className="text-black group-hover:text-white text-sm">
                              Add
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="part-2 text-left px-1 mt-3 mb-1 w-full overflow-clip text-ellipsis">
                      <h3 className="wrap-break-word text-2xl mb-2.5 font-reckless text-ellipsis ">
                        Organic Tropical Green Tea
                      </h3>
                      <p className="max-w-fit mb-2 font-figtree text-xs lg:text-sm font-medium ">
                        From $19.55
                      </p>
                      <p className="wrap-break-word font-figtree text-neutral-700 text-ellipsis w-full text-xs lg:text-sm ">
                        Our Organic Tropical Green is a fruity and fun take on a
                        classic green tea.
                      </p>
                    </div>
                  </div>

                  <div className="card cursor-pointer shrink-0 snap-start max-w-full lg:w-[30%] md:w-[40%] w-[50%] h-[72vh]">
                    <div className="part-1 relative group/relative transition-all duration-100 h-[70%] overflow-hidden border border-black rounded-md bg-[#c1ee91]">
                      <div className="img-container  relative w-full h-full flex items-center justify-center">
                        <img
                          src="/img-1.png"
                          alt="card image 1"
                          className="object-cover object-center group-hover/relative:scale-105"
                        />
                      </div>
                      <div className="content absolute flex flex-col justify-between inset-0 w-full h-full z-10 py-4 px-2.5">
                        <div className="flex items-center justify-between">
                          <h2 className="uppercase rounded-md bg-white font-midnight-semibold  text-lg inline-block py-0.4 px-1 border border-black">
                            tea scahets
                          </h2>

                          <div className="rating font-figtree flex items-center gap-1">
                            <i className="ri-star-s-fill text-xs text-neutral-700"></i>
                            <span className="text-xs text-neutral-700">
                              4.71 (84)
                            </span>
                          </div>
                        </div>
                        <div className="add w-full mt-auto flex items-center justify-end">
                          <div className="bg-white group hover:bg-black font-figtree rounded-md border border-black px-2 transition-all duration-200 cursor-pointer flex flex-col items-center">
                            <i className="ri-add-line text-black group-hover:text-white -mb-1"></i>
                            <span className="text-black group-hover:text-white text-sm">
                              Add
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="part-2 text-left px-1 mt-3 mb-1 w-full overflow-clip text-ellipsis">
                      <h3 className="wrap-break-word text-2xl mb-2.5 font-reckless text-ellipsis ">
                        Organic Tropical Green Tea
                      </h3>
                      <p className="max-w-fit mb-2 font-figtree text-xs lg:text-sm font-medium ">
                        From $19.55
                      </p>
                      <p className="wrap-break-word font-figtree text-neutral-700 text-ellipsis w-full text-xs lg:text-sm ">
                        Our Organic Tropical Green is a fruity and fun take on a
                        classic green tea.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
           
             <div className="w-full flex items-center justify-center">
              <button className="bg-[#2a2857] font-figtree outline-none font-medium text-lg text-white rounded-full transition-all duration-400 hover:bg-white hover:text-black hover:border hover:border-black py-3 cursor-pointer px-15">
                Explore All Teas
              </button>
            </div>
          </div>
        </div>
      </section> 

      <DiscoverSection/>

      <ForestSection/>

      <ReviewSection/>

      <PartnerSection/>

      <ChaiMoodSection/>

      <Journal/>

      <OrangeSection/>

      <MoreInfo/>

      <Footer/>

    </main>
  );
};

export default App;
