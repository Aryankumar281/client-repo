import mainPhoto from "../assets/main-photo.jpg"

export default function About() {
  return (
    <section className="bg-[#cfcfcf] text-[#4d4d4d] py-16 px-4 md:px-24 flex flex-col items-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 tracking-wide w-full text-center md:text-left md:ml-10">
        ABOUT <span className="text-[#cf4d19]">ME</span>
      </h2>

      <div className="flex flex-col md:ml-[10rem] md:flex-row gap-10 md:gap-24 items-center w-full justify-center">
        {/* Left big photo */}
        <div className="relative mb-8 md:mb- md:flex-1 flex justify-center w-full max-w-md">
          <div
            className="border border-gray-600 absolute -top-2 left-2 md:-top-4 md:-left-4 w-[95%] h-[95%] md:w-full md:h-full rounded-md pointer-events-none"
          ></div>
          <img
            src={mainPhoto}
            alt="Photographer holding camera"
            className="rounded-md shadow-lg grayscale w-full max-w-[330px] md:max-w-full"
          />
        </div>

        {/* Text and button */}
        <div className="md:flex-1 text-center md:text-left max-w-xl mx-auto">
          <p className="mt-4 mb-8 leading-relaxed text-base md:text-xl">
            I'm Manjeet Kumar, a seasoned photographer & cinematographer. Specializing in commercial & event visuals, I capture moments & brands with creativity. With attention to detail, I deliver high-quality visuals. Let's collaborate to bring your vision to life! Passionate about storytelling through visuals.
          </p>

          <button className="bg-[#cf4d19] hover:bg-[#ff4800] transition-colors text-white font-semibold py-3 px-8 rounded-md">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
