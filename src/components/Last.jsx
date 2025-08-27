import img1 from "../assets/view.png";
import img2 from "../assets/Group-26.png";
import Button from "./Button";
import fast from "../assets/fastcompany-logo.png";
import past from "../assets/past-logo.png";
import homegrounds from "../assets/homegrounds-logo.png";
import martha from "../assets/martha-stewart-logo.png";
import buzzfeed from "../assets/buzzfeed-logo.png";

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
            <div className="text-lg text-white mb-4 lg:text-5xl">
              MAKE EVERY CUP AN EXPERIENCE.
            </div>
            <div className="text-xs text-white mt-2 max-w-11/12 md:max-w-md mx-auto lg:text-lg">
              Have your French pressed coffee anywhere with ESPRO’s Travel
              Press. A double micro-filter eliminates grit for your smoothest
              cup on the go, and the mug fits right in a car cup holder or
              bike’s water bottle cage.
            </div>
            <Button
              text="shop travel press"
              className="px-6 py-2 mt-4 lg:mt-8"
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
          <div className="mt-6 tracking-widest text-4xl lg:text-5xl text-[#AACBD8]">
            PRESS. SIP. ENJOY.
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="font-[Josefin-Sans] text-xs text-black tracking-wider uppercase justify-self-center font-bold lg:text-lg">
          In the press
        </div>
        <div className="text-sm text-black justify-self-center w-11/12 mt-4 lg:text-lg text-center">
          “The result is a richly flavored, super aromatic cup of coffee without
          the usual silt in the bottom. The press isn’t just for coffee,
          either—there’s also a tea filter available that isolates tea leaves to
          prevent oversteeping.”
        </div>
        <div className="mt-4">
          <div className="flex flex-col md:flex-row gap-1 md:gap-0 lg:gap-6 justify-center items-center md:flex-wrap">
            {" "}
            <img src={fast} alt="fast logo" className="w-fit" />
            <img src={past} alt="past logo" className="w-fit" />
            <img src={homegrounds} alt="homegrounds logo" className="w-fit" />
            <img src={martha} alt="martha logo" className="w-fit" />
            <img src={buzzfeed} alt="fast logo" className="w-fit" />
          </div>
        </div>
      </div>

      {/* Slider before Footer */}
      <div className="bg-[#EFF5F7] mt-12">
        <div className="pt-6">
          <div className="font-bold text-black text-xl text-center p-2">
            SHOW US YOUR BEST POUR.
          </div>
          <div className="text-center text-sm p-2">
            Making coffee better — one cup at a time. Share your best ☕️
            moments with us #ESPRO
          </div>
          <div className="text-center">
            Follow us on Instagram
            <Button
              text="Follow us on Instagram"
              bgColor="transparent"
              textColor="black"
              borderColor="black"
              className="m-2 px-8 py-4"
            />{" "}
          </div>
        </div>
      </div>
    </>
  );
}
