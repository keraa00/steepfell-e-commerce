import heroImg from "../assets/hero.jpeg";
import Button from "./Button";

export default function Hero() {
  return (
    <>
      {" "}
      <section
        className="relative w-full h-[90vh] bg-cover bg-center bg-no-repeat flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="flex flex-col justify-center align-center z-10">
          <h1 className=" -mt-10 mb-4 text-white text-4xl md:text-6xl lg:text-7xl 2xl:text-9xl font-bold uppercase text-center px-2 font-[monospace] tracking-wide font-bold">
            Brew anywhere. Be anywhere.
          </h1>
          <p className="w-sm md:w-xl lg:w-3xl 2xl:w-7xl 2xl:pt-12 text-white text-sm md:text-md lg:text-2xl xl:text-xl 2xl:text-5xl px-4 font-[Nunito] flex self-center font-thin">
            Whether you're exploring the mountains, working from a café, or
            relaxing at home — our coffee is crafted to move with you. Enjoy
            rich flavor and bold energy, wherever life takes you.
          </p>
          <div className="flex self-center absolute bottom-1/6">
            <Button
              text="POUR ON THE GO"
              textColor="#221F20"
              bgColor="white"
              borderColor="black"
              className="mt-6 px-10 py-4 2xl:py-10 2xl:px-22 2xl:text-5xl"
            />
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 text-white text-md cursor-pointer group">
          <span className="flex items-center gap-2 text-white tracking-widest 2xl:text-5xl pb-4">
            EXPLORE{" "}
            <span className="transition-transform duration-300 group-hover:translate-y-1">
              &#8595;
            </span>
          </span>
        </div>
      </section>
    </>
  );
}
