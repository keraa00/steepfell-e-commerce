import { useState } from "react";
import img1 from "../assets/collection1.png";
import img2 from "../assets/collection2.png";
import img3 from "../assets/collection3.png";
import img4 from "../assets/collection4.png";

const mobileCards = [
  {
    img: img1,
    title: "ESPRO COFFEE FRENCH PRESS P7",
    price: "$109.95 - $139.95",
    rating: "★★★★★",
    left: 0,
    top: 4,
    variants: ["#221f20", "#CACCCE", "#676B6D", "#285C4D", "#02205C"],
  },
  {
    img: img2,
    title: "ESPRO COFFEE FRENCH PRESS P6",
    price: "$89.95",
    oldPrice: "$99.95",
    rating: "★★★★☆",
    left: 0,
    top: 4,
    badge: { text: "SALE", color: "bg-red-600" },
  },
  {
    img: img3,
    title: "BLOOM POUR OVER COFFEE BREWING KIT, 18 OZ",
    price: "$99.95",
    rating: "★★★★★",
    left: 0,
    top: 4,
    badge: { text: "NEW!", color: "bg-[#6BBBAE]" },
  },
  {
    img: img4,
    title: "ESPRO ULTRALIGHT COFFEE PRESS P0",
    price: "$44.95",
    rating: "★★★★★",
    left: 6,
    top: 10,
    // badge: { text: "BACK IN STOCK", color: "bg-[#8DB9CA]" },
  },
];

export default function Collection() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? mobileCards.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === mobileCards.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="flex justify-center mt-12 font-[Josefin-Sans] text-xs lg:text-lg 2xl:text-3xl tracking-wide">
        POUR YOUR BEST CUP WITH
      </div>
      <div className="flex justify-center mt-2 text-[#221F20] font-[monospace] text-3xl lg:text-4xl  2xl:text-6xl font-bold">
        OUR BEST SELLERS
      </div>

      {/* --- Mobile Slider --- */}
      <div className="relative mt-12 md:hidden flex justify-center items-center">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md"
        >
          &#8592;
        </button>

        {/* Slide */}
        <div className="w-64 m-2 relative min-h-[400px] flex flex-col items-start">
          <div className="relative w-full">
            <img
              src={mobileCards[current].img}
              alt={mobileCards[current].title}
              className="w-full"
            />

            {mobileCards[current].badge && (
              <div
                className={`absolute top-${mobileCards[current].top} -left-${mobileCards[current].left} rotate-[-90deg] text-white text-[10px] px-2 py-[2px] font-bold shadow-md ${mobileCards[current].badge.color}`}
              >
                {mobileCards[current].badge.text}
              </div>
            )}
          </div>
          <div className="text-yellow-400 text-md mb-2 mt-2">
            {mobileCards[current].rating}
          </div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            {mobileCards[current].title}
          </div>
          <div className="text-sm text-[#221F20] mt-4">
            {mobileCards[current].price}
            {mobileCards[current].oldPrice && (
              <span className="text-[#CACCCE] ml-2">
                {mobileCards[current].oldPrice}
              </span>
            )}
          </div>
          {/* Add dynamic variants TO DO ! */}
          <div className="flex gap-2 mt-2">
            <div className="w-5 h-5 mt-2 bg-[#221f20] rounded-full border ring-2 ring-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-white rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-[#CACCCE] rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-black rounded-full border border-gray-400"></div>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md"
        >
          &#8594;
        </button>
      </div>

      {/* --- Desktop Layout --- */}
      <div className="hidden md:flex mt-12 gap-4 2xl:gap-44 justify-center">
        <div className="w-64 m-2 relative">
          <img src={img1} alt="first product" className="cursor-pointer" />
          <div className="text-yellow-400 text-md mb-2">★★★★★</div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            ESPRO COFFEE FRENCH PRESS P7
          </div>
          <div className="text-sm text-[#221F20] mt-4">$109.95 - $139.95</div>
          <div className="flex gap-1">
            <div className="w-5 h-5 mt-2 bg-[#221f20] rounded-full border ring-2 ring-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-white rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-[#CACCCE] rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-black rounded-full border border-gray-400"></div>
          </div>
        </div>
        <div className="w-64 m-2 relative">
          <img src={img2} alt="second product" className="cursor-pointer" />
          <div className="absolute top-4 left-1 bg-red-600 text-white text-[10px] px-2 py-[2px] rotate-[-90deg] font-bold shadow-md">
            SALE
          </div>
          <div className="text-yellow-400 text-md mb-2">
            ★★★★<span className="text-gray-200">★</span>
          </div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            ESPRO COFFEE FRENCH PRESS P6
          </div>
          <div className="text-sm text-[#221F20] mt-4">
            $89.95 <span className="text-[#CACCCE]">$99.95</span>
          </div>
          <div className="flex gap-1">
            <div className="w-5 h-5 mt-2 bg-[#221f20] rounded-full border ring-2 ring-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-[#CACCCE] rounded-full border border-gray-400"></div>
          </div>
        </div>
        <div className="w-64 m-2 relative">
          <img src={img3} alt="third product" className="cursor-pointer" />
          <div className="absolute top-4 left-1 bg-[#6BBBAE] text-white text-[10px] px-2 py-[2px] rotate-[-90deg] font-bold shadow-md">
            NEW!
          </div>
          <div className="text-yellow-400 text-md mb-2">★★★★★</div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            BLOOM POUR OVER COFFEE BREWING KIT, 18 OZ
          </div>
          <div className="text-sm text-[#221F20] mt-4">$99.95</div>
        </div>
        <div className="w-64 m-2 relative">
          <img src={img4} alt="fourth product" className="cursor-pointer" />
          <div className="absolute top-11 -left-5 bg-[#8DB9CA] text-white text-[10px] px-2 py-[2px] rotate-[-90deg] font-bold shadow-md">
            BACK IN STOCK
          </div>
          <div className="text-yellow-400 text-md mb-2">★★★★★</div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            ESPRO ULTRALIGHT COFFEE PRESS P0
          </div>
          <div className="text-sm text-[#221F20] mt-4">$44.95</div>
          <div className="flex gap-1">
            <div className="w-5 h-5 mt-2 bg-[#221F20] rounded-full border ring-2 ring-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-white rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-[#676B6D] rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-black rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-[#285C4D] rounded-full border border-gray-400"></div>
            <div className="w-5 h-5 mt-2 bg-[#02205C] rounded-full border border-gray-400"></div>
          </div>
        </div>
      </div>
    </>
  );
}
