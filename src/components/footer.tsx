const Footer = () => {
  return (
    <footer className="w-full   bg-[#c1dbff]  py-6 flex flex-col gap-1">
      <div className="w-full flex justify-center">
        <img src="/logo.svg" alt="logo" className="lg:w-50 pointer-events-none w-40 h-auto" />
      </div>

      <div className=" w-full relative">
        <img
          src="/footer.png"
          alt="footer image"
          className="w-full pointer-events-none h-72 object-cover object-center"
        />
      </div>

      <div className="w-full flex justify-center">
        <p className="font-roboto max-w-60 leading-4 selection:bg-[#efbd3b] text-center text-sm uppercase text-neutral-700 max-w-[]">
          &copy; Two leaves and a Bud 2026 Site by Manufactur
        </p>
      </div>
    </footer>
  );
};

export default Footer;
