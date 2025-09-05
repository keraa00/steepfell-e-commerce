import gallery1 from "../assets/gallery1.png";
import gallery2 from "../assets/gallery2.png";
import gallery3 from "../assets/gallery3.png";
import gallery4 from "../assets/gallery4.png";
import gallery5 from "../assets/gallery5.png";
import gallery6 from "../assets/gallery6.png";

export default function Gallery() {
  return (
    <div className="bg-[#F3F7F9] w-full min-h-screen p-10">
      <div className="flex flex-col mt-16 justify-center items-center text-center">
        <div className="text-[#221F20] tracking-wide font-[monospace] text-sm font-bold lg:text-lg 2xl:text-4xl">
          DESIGNED FOR REAL LIFE
        </div>
        <div className="text-[#221F20] font-bold text-2xl font-[monospace] w-full self-center p-4 lg:text-4xl 2xl:text-6xl">
          COFFEE MADE FOR YOUR LIFE ON THE GO.
        </div>

        <div className=" hidden md:block w-10/12 self-center text-[#221F20] text-sm mb-10 lg:text-lg 2xl:text-3xl 2xl:pt-6 2xl:pb-6 2xl:mb-12">
          We understand coffee is a big part of your busy, active life. That’s
          why we create and develop products that allow you to bring your
          passion for <b>coffee—when you want it</b>—and wherever life takes
          you.
        </div>

        {/* Responsive image grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          <img
            className="w-full rounded-xl shadow-md object-cover cursor-pointer"
            src={gallery1}
            alt="product in hand"
          />
          <img
            className="w-full rounded-xl shadow-md object-cover cursor-pointer"
            src={gallery2}
            alt="book on table"
          />
          <img
            className="w-full rounded-xl shadow-md object-cover cursor-pointer"
            src={gallery6}
            alt="product in hand"
          />
        </div>
      </div>
    </div>
  );
}
