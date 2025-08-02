import img1 from "../assets/view.png";
import img2 from "../assets/Group-26.png";
import Button from "./Button";

export default function Last() {
  return (
    <>
      <div className="mt-12 flex flex-col md:flex-row h-screen  ">
        <div className="relative">
          <img src={img1} alt="mountain view" />
          <div className="absolute top-1/6 text-center">
            <div className="text-lg text-center text-white">
              MAKE EVERY CUP AN EXPERIENCE.
            </div>
            <div className="text-xs text-center text-white mt-2 w-11/12 justify-self-center">
              Have your French pressed coffee anywhere with ESPRO’s Travel
              Press. A double micro-filter eliminates grit for your smoothest
              cup on the go, and the mug fits right in a car cup holder or
              bike’s water bottle cage.
            </div>
            <Button
              text="shop travel press"
              className="px-6 py-2 mt-2"
              textColor="black"
              bgColor="white"
              borderColor="black"
            />
          </div>
        </div>
        {/* <div>druga</div> */}
      </div>
    </>
  );
}
