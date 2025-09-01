import { FaFacebook, FaInbox, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="mt-12 bg-[#659AB1]">
      <div className="p-6">
        <div className="mt-4">
          <p className="uppercase text-white text-3xl font-bold font-[monospace] tracking-tight text-center">
            NEVER MISS A DROP.
          </p>
          <p className="text-[#EFF5F7] text-md font-[Nunito] mt-2 text-center">
            Sign up to be the first to know about exclusive new deals, product
            launches and more.
          </p>
        </div>
        <div className="bg-[#84AEC1] rounded-md mt-6 flex">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-grow px-4 py-3 border-none rounded-l-lg focus:outline-none text-white font-semibold"
          />
          <button className="px-6 py-3 bg-transparent text-[#EFF5F7] font-bold border-none transition text-md">
            Sign up
          </button>
        </div>
      </div>

      <div className="p-6 -mt-12 -mb-8 md:mt-2 md:mb-0 flex flex-nowrap justify-between">
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="w-1 h-1 bg-white rounded-full m-1"></div>
        ))}
      </div>
      <div className="md:flex md:flex-row items-center justify-center">
        <div className="p-6 -mb-6">
          <div className="text-white text-6xl">ESPRO</div>
          <div className="text-white mt-4 text-sm">
            <p>We’re here to help.</p>
            <p>service@espro.com</p>
            <p>1.844.377.7622</p>
          </div>
        </div>

        <div className="p-6 text-white -mb-6">
          <div className="font-bold">LEARN</div>
          <div className="font-light">
            <div>Blog</div>
            <div>Our Story</div>
            <div>Brew Guides</div>
            <div>Retailers</div>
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
              <FaFacebook className="text-xl" />
            </div>
            <div>
              <FaInstagram className="text-xl" />
            </div>
            <div>
              <FaTwitter className="text-xl" />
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
