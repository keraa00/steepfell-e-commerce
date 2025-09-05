import img1 from "../assets/products1.jpeg";
import img1h from "../assets/products1hover.png";
import img2 from "../assets/products2.png";
import img2h from "../assets/products2hover.png";
import img3 from "../assets/products3.png";
import img3h from "../assets/products3hover.png";
import Button from "./Button";

export default function Products() {
  return (
    <div className="mt-12">
      <div className="text-2xl uppercase font-bold font-[monospace] tracking-wider text-center mb-8 lg:text-2xl 2xl:text-7xl">
        Explore our products
      </div>

      <div className="flex flex-col gap-6 items-center md:flex-row md:justify-center md:gap-12">
        {/* Product 1 */}
        <div className="w-4/5 md:w-1/3 relative group cursor-pointer">
          <img
            src={img1}
            alt="Product 1"
            className="w-full rounded-xl shadow-md cursor-pointer"
          />
          <img
            src={img1h}
            alt="Product 1 Hover"
            className="w-full rounded-xl shadow-md absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          {/* Shared overlay text (always visible) */}
          <div className="absolute top-4 left-4 z-10">
            <div className="text-white uppercase font-bold tracking-wide text-md sm:text-base lg:text-xl 2xl:text-5xl">
              FRENCH PRESS
            </div>
          </div>
          {/* SHOP NOW button (only on hover) */}
          <div className="absolute top-12 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <Button
              text="SHOP NOW"
              bgColor="white"
              textColor="black"
              className="px-6 py-2"
            />
          </div>
        </div>

        {/* Product 2 */}
        <div className="w-4/5 md:w-1/3 relative group cursor-pointer">
          <img
            src={img2}
            alt="Product 2"
            className="w-full rounded-xl shadow-md"
          />
          <img
            src={img2h}
            alt="Product 2 Hover"
            className="w-full rounded-xl shadow-md absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Shared overlay text (always visible) */}
          <div className="absolute top-4 left-4 z-10">
            <div className="text-white uppercase font-bold tracking-wide text-md sm:text-base lg:text-xl 2xl:text-5xl">
              POUR OVER
            </div>
          </div>
          {/* SHOP NOW button (only on hover) */}
          <div className="absolute top-12 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <Button
              text="SHOP NOW"
              bgColor="white"
              textColor="black"
              className="px-6 py-2"
            />
          </div>
        </div>

        {/* Product 3 */}
        <div className="w-4/5 md:w-1/3 relative group cursor-pointer">
          <img
            src={img3}
            alt="Product 3"
            className="w-full rounded-xl shadow-md"
          />
          <img
            src={img3h}
            alt="Product 3 Hover"
            className="w-full rounded-xl shadow-md absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Shared overlay text (always visible) */}
          <div className="absolute top-4 left-4 z-10">
            <div className="text-white uppercase font-bold tracking-wide text-md sm:text-base lg:text-xl 2xl:text-5xl">
              COLD BREW
            </div>
          </div>
          {/* SHOP NOW button (only on hover) */}
          <div className="absolute top-12 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <Button
              text="SHOP NOW"
              bgColor="white"
              textColor="black"
              className="px-6 py-2"
            />
          </div>
        </div>
      </div>

      <div className="justify-self-center mt-6 ">
        <Button
          text="Shop all products"
          borderColor="black"
          className="px-6 py-2 mt-2 2xl:px-12 2xl:py-12 2xl:text-5xl"
        />
      </div>
    </div>
  );
}
