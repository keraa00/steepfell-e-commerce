import { FaFacebook, FaInbox, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="mt-12 bg-[#659AB1]">
      <div className="p-6">
        <div className="mt-4">
          <p className="uppercase text-white text-3xl font-bold font-[monospace] tracking-tight text-center 2xl:text-7xl">
            NEVER MISS A DROP.
          </p>
          <p className="text-[#EFF5F7] text-md font-[Nunito] mt-2 text-center 2xl:text-4xl 2xl:pt-8 2xl:pb-8">
            Sign up to be the first to know about exclusive new deals, product
            launches and more.
          </p>
        </div>
        <div className="bg-[#84AEC1] rounded-md mt-6 flex">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow px-4 py-3 border-none rounded-l-lg focus:outline-none text-white font-semibold 2xl:text-6xl"
          />
          <button className="px-6 py-3 bg-transparent text-[#EFF5F7] font-bold border-none transition text-md 2xl:text-5xl cursor-pointer">
            Sign up
          </button>
        </div>
      </div>

      <div className="p-6 -mt-12 -mb-8 md:mt-2 md:mb-0 flex flex-nowrap justify-between">
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-white rounded-full m-1"></div>
        ))}
      </div>
      <div className="md:flex md:flex-row items-center justify-center 2xl:gap-64">
        <div className="p-6 -mb-6">
          <div className="text-white text-6xl 2xl:text-8xl">ESPRO</div>
          <div className="text-white mt-4 text-sm 2xl:text-3xl">
            <p className="2xl:p-2">We’re here to help.</p>
            <p className="2xl:p-2">service@espro.com</p>
            <p className="2xl:p-2">1.844.377.7622</p>
          </div>
        </div>

        <div className="p-6 text-white -mb-6">
          <div className="font-bold 2xl:text-6xl">LEARN</div>
          <div className="font-light 2xl:text-3xl">
            <p className="2xl:p-2">Blog</p>
            <p className="2xl:p-2">Our Story</p>
            <p className="">Brew Guides</p>
            <p>Retailers</p>
          </div>
        </div>

        <div className="p-6 text-white -mb-6">
          <div className="font-bold">SUPPORT</div>
          <div className="font-light">
            <div>FAQ</div>
            <div>Shipping & Returns</div>
            <div>Our Guarantee</div>
          </div>
        </div>

        <div className="p-6 text-white -mb-6">
          <div className="font-bold">COMPANY</div>
          <div className="font-light">
            <div>Contact</div>
            <div>Join Us</div>
            <div>Press</div>
          </div>
        </div>

        {/* social media icons */}
        <div className="p-6 text-white -mb-6">
          <div className="font-bold">CONNECT WITH US</div>
          <div className="font-light flex gap-4 mt-2">
            <div className="">
              <FaFacebook className="text-xl cursor-pointer" />
            </div>
            <div>
              <FaInstagram className="text-xl cursor-pointer" />
            </div>
            <div>
              <FaTwitter className="text-xl cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
      {/* Rights... */}
      <div className="p-6 mt-12 border-t max-w-7xl mx-auto text-white flex flex-col gap-2 items-center">
        <p>Copyright © 2021 Espro Inc.</p>
        <p>Terms & Privacy</p>
        <p>Patents</p>
      </div>
    </div>
  );
}
