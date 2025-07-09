import img1 from "../assets/collection1.png";
import img2 from "../assets/collection2.png";
import img3 from "../assets/collection3.png";
import img4 from "../assets/collection4.png";

export default function Collection() {
  return (
    <>
      <div className="flex justify-center mt-12 font-[Josefin-Sans] text-xs tracking-wide">
        POUR YOUR BEST CUP WITH
      </div>
      <div className="flex justify-center mt-2 text-[#221F20] font-[Barlow Condensed] text-2xl font-bold">
        OUR BEST SELLERS
      </div>

      {/* Cards */}
      <div className="flex mt-12 ga-4">
        <div className="w-64 m-2">
          <img src={img1} alt="first product" />
          <div className="text-yellow-400 text-md mb-2">★★★★★</div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            ESPRO COFFEE FRENCH PRESS P7
          </div>
          <div className="text-sm text-[#221F20] mt-4">$109.95 - $139.95</div>
          <div className="flex gap-1">
            <div className="w-6 h-6 mt-2 bg-[#221f20] rounded-full"></div>
            <div className="w-6 h-6 mt-2 bg-white rounded-full border border-black"></div>
          </div>
        </div>
        <div className="w-64 m-2">
          <img src={img2} alt="second product" />
          <div className="text-yellow-400 text-md mb-2">
            ★★★★<span className="text-gray-200 text-md mb-2">★</span>
          </div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            ESPRO COFFEE FRENCH PRESS P6
          </div>
          <div className="text-sm text-[#221F20] mt-4">
            $89.95 <span className="text-[#CACCCE]">$99.95</span>
          </div>
        </div>
        <div className="w-64 m-2">
          <img src={img3} alt="third product" />
          <div className="text-yellow-400 text-md mb-2">★★★★★</div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            BLOOM POUR OVER COFFEE BREWING KIT, 18 OZ
          </div>
          <div className="text-sm text-[#221F20] mt-4">$99.95</div>
        </div>
        <div className="w-64 m-2">
          <img src={img4} alt="fourth product" />
          <div className="text-yellow-400 text-md mb-2">★★★★★</div>
          <div className="text-[#221F20] font-[Josefin-Sans] text-sm font-semibold uppercase">
            ESPRO ULTRALIGHT COFFEE PRESS P0
          </div>
          <div className="text-sm text-[#221F20] mt-4">$44.95</div>
        </div>
      </div>
    </>
  );
}
