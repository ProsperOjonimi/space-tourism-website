function Home() {
  return (
    <div className="flex justify-center flex-col  lg:flex-row lg:items-end lg:min-w-[1110px] ">
      <div className="flex flex-col gap-[24px] lg:w-[540px] ">
        <p className="text-blue-300 flex justify-center barlow-condensed-regular text-[16px] md:text-[28px] lg:justify-start ">
          SO, YOU WANT TO TRAVEL TO
        </p>
        <p className="text-white bellefair-regular flex justify-center text-[80px] md:text-[144px] lg:justify-start">
          SPACE
        </p>
        <p className="text-blue-300 text-[15px] text-center barlow-regular md:text-[16px] lg:text-left ">
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>
      <div className="flex justify-center items-center h-[382px] lg:ml-auto">
        <button className="w-[144px] h-[144px] rounded-[999px] bg-[white] md:w-[272px] md:h-[272px]">
          <p className="bellefair-regular text-blue-900 text-[18px] md:text-[32px]">
            EXPLORE
          </p>
        </button>
      </div>
    </div>
  );
}

export default Home;
