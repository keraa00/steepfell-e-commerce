import img1 from "../assets/view.png";
import img2 from "../assets/Group-26.png";
import Button from "./Button";
import fast from "../assets/fastcompany-logo.png";
import past from "../assets/past-logo.png";
import homegrounds from "../assets/homegrounds-logo.png";
import martha from "../assets/martha-stewart-logo.png";
import buzzfeed from "../assets/buzzfeed-logo.png";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import slider4 from "../assets/slider4.png";
import slider5 from "../assets/slider5.png";
import slider6 from "../assets/slider6.png";

export default function Last() {
  return (
    <>
      <div className="mt-12 flex flex-col md:flex-row md:h-screen">
        {/* Left side */}
        <div className="relative w-full md:flex-1 md:h-full">
          <img
            src={img1}
            alt="mountain view"
            className="w-full md:h-full md:object-cover"
          />
          <div className="absolute top-1/6 text-center w-full px-4 md:top-1/4 md:left-1/2 md:-translate-x-1/2 md:transform">
            <div className="text-lg text-white mb-4 lg:text-5xl 2xl:text-7xl">
              MAKE EVERY CUP AN EXPERIENCE.
            </div>
            <div className="text-xs text-white mt-2 max-w-11/12 md:max-w-md mx-auto lg:text-lg 2xl:text-4xl 2xl:max-w-11/12 2xl:mt-16 2xl:mb-6">
              Have your French pressed coffee anywhere with ESPRO’s Travel
              Press. A double micro-filter eliminates grit for your smoothest
              cup on the go, and the mug fits right in a car cup holder or
              bike’s water bottle cage.
            </div>
            <Button
              text="shop travel press"
              className="px-6 py-2 mt-4 lg:mt-8 2xl:px-12 2xl:py-12 2xl:text-5xl"
              textColor="black"
              bgColor="white"
              borderColor="black"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="bg-[#8DB9CA] w-full flex flex-col items-center justify-center md:flex-1 md:h-full">
          <img
            src={img2}
            alt="travel espro"
            className="w-1/2 h-auto mt-4 md:w-10/12"
          />
          <div className="mt-6 tracking-widest text-4xl lg:text-5xl 2xl:text-8xl font-semibold text-[#AACBD8]">
            PRESS. SIP. ENJOY.
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="font-[monospace] text-xs text-black tracking-wider uppercase justify-self-center font-bold lg:text-2xl 2xl:text-6xl">
          In the press
        </div>
        <div className="text-sm text-black justify-self-center w-11/12 mt-4 lg:text-lg text-center 2xl:text-4xl 2xl:mb-16 2xl:mt-12">
          “The result is a richly flavored, super aromatic cup of coffee without
          the usual silt in the bottom. The press isn’t just for coffee,
          either—there’s also a tea filter available that isolates tea leaves to
          prevent oversteeping.”
        </div>
        <div className="mt-4">
          <div className="flex flex-col md:flex-row gap-1 md:gap-0 lg:gap-6 justify-center items-center md:flex-wrap 2xl:gap-32">
            {" "}
            <img src={fast} alt="fast logo" className="w-fit 2xl:h-24" />
            <img src={past} alt="past logo" className="w-fit 2xl:h-24" />
            <img
              src={homegrounds}
              alt="homegrounds logo"
              className="w-fit 2xl:h-24"
            />
            <img src={martha} alt="martha logo" className="w-fit 2xl:h-24" />
            <img src={buzzfeed} alt="fast logo" className="w-fit 2xl:h-24" />
          </div>
        </div>
      </div>

      {/* Slider before Footer */}
      <div className="bg-[#EFF5F7] mt-12">
        <div className="pt-6">
          <div className="font-bold font-[monospace]  text-black text-xl text-center p-2 lg:text-2xl 2xl:text-6xl tracking-wide 2xl:pt-12">
            SHOW US YOUR BEST POUR.
          </div>
          <div className="text-center text-sm lg:text-lg p-2 2xl:text-4xl 2xl:pt-12">
            Making coffee better — one cup at a time. Share your best ☕️
            moments with us #ESPRO
          </div>
          <div className="text-center 2xl:mt-16">
            <button
              className="inline-flex items-center justify-center gap-2 text-sm rounded-3xl font-semibold tracking-widest uppercase transition-all duration-300 hover:px-12 cursor-pointer m-2 px-10 py-4 2xl:text-5xl 2xl:px-10 2xl:py-10"
              style={{
                border: "2px solid black",
                backgroundColor: "transparent",
                color: "black",
              }}
            >
              <FaInstagram className="shrink-0 text-lg 2xl:text-5xl" />
              Follow us on Instagram
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="mt-12 overflow-x-auto overflow-y-hidden scrollbar-hide">
          <div className="flex gap-4 px-4 items-center justify-center 2xl:gap-8">
            {[slider1, slider2, slider3, slider4, slider5, slider6].map(
              (img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`slider-${index + 1}`}
                  className={`
            h-40 sm:h-52 md:h-60 lg:h-72 xl:h-80 2xl:h-96 
            w-auto flex-shrink-0 object-cover
            ${index % 2 === 0 ? "translate-y-8" : "-translate-y-4"}
          `}
                />
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}
