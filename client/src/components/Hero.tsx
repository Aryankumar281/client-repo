import mainPhoto from "../assets/main-photo.jpg";

export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row justify-center items-center text-center px-6 bg-[#e6e6e6] text-[#4d4d4d] pl-0 md:pl-[12rem] pt-20 md:pt-0">
      <div className="w-full md:w-auto">
        <h1 className="text-5xl md:text-5xl font-bold mb-4 text-[#4d4d4d]">
          Hi, I’m <span className="text-[#cf4d19] ">Manjeet Kumar</span>
        </h1>
        <p className="playwrite-au-qld max-w-xl text-lg md:text-xl mb-8 font-Pla">
          Capturing life's <span className="text-[#ff7945]">precious</span> moments through my lens
        </p>
        <a
          href="#projects"
          className="inline-block bg-[#cf4d19] hover:bg-[#ff4800] transition-all text-white font-semibold py-3 px-6 rounded-md"
        >
          View My Work
        </a>
      </div>
      <div className="md:w-1/2 mt-10 ml-5 md:mt-0 flex justify-center relative w-full">
        <div
          className="absolute top-2 right-[10rem] w-[60%] h-[100%] rounded-lg bg-[#cf4d19] shadow-lg"
          style={{ transform: "rotate(-3deg)", zIndex: 0 }}
        ></div>

        <img
          src={mainPhoto}
          className="rounded-lg w-full max-w-[30em] shadow-lg relative z-10"
          alt="photo Main"
        />
      </div>
    </div>
  );
}
