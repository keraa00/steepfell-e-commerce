import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PiBicycle, PiCoffee, PiThermometerHot } from "react-icons/pi";
import viewArch from "../../assets/view.png?aspect=4:5&responsive";
import Button from "../../components/ui/Button";
import Picture from "../../components/ui/Picture";
import Reveal, { RevealGroup, RevealItem } from "../../components/ui/Reveal";
import { images } from "../../data/images";

const features = [
  { icon: PiCoffee, text: "Double micro-filter for a grit-free cup" },
  { icon: PiThermometerHot, text: "Vacuum-insulated, hot for hours" },
  { icon: PiBicycle, text: "Fits cup holders and bike bottle cages" },
];

/** Commuter Press story on forest green, with an arched landscape and an inset product shot. */
export default function TravelBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 30]);

  return (
    <section ref={ref} aria-labelledby="travel-title" className="on-dark overflow-hidden bg-forest text-tan-light">
      <div className="container-page grid items-center gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="arch relative aspect-[4/5] w-[82%] bg-forest-deep">
            <m.div className="absolute inset-0" style={{ y, scale: reduce ? 1 : 1.14 }}>
              <Picture
                src={viewArch}
                alt="Hiker in a yellow jacket sitting on a granite ledge above a deep mountain valley"
                sizes="(min-width: 1024px) 36vw, 75vw"
                className="block h-full"
                imgClassName="h-full w-full object-cover"
              />
            </m.div>
          </div>
          <Reveal className="absolute -bottom-8 right-0 w-[46%]" delay={0.15}>
            <Picture
              src={images.commuterHands}
              alt="Hands opening a black Commuter Press outdoors"
              sizes="(min-width: 1024px) 18vw, 40vw"
              className="block overflow-hidden rounded-card ring-8 ring-forest"
              imgClassName="aspect-square w-full object-cover"
            />
          </Reveal>
        </div>

        <RevealGroup>
          <RevealItem>
            <p className="eyebrow text-tan">The Commuter Press</p>
            <h2 id="travel-title" className="mt-4 text-display-xl text-card">
              Make every cup an <em>experience.</em>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-lg text-lead">
              Have your French pressed coffee anywhere. A double micro-filter eliminates grit for your smoothest cup on the go,
              and the mug fits right in a car cup holder or your bike&rsquo;s bottle cage.
            </p>
          </RevealItem>
          <RevealItem>
            <ul className="mt-8 space-y-4">
              {features.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest-deep text-lg text-tan">
                    <Icon aria-hidden />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </RevealItem>
          <RevealItem className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
            <Button to="/product/commuter-press" variant="light" size="lg">
              Shop the Commuter Press
            </Button>
            <p className="font-display text-display-sm italic text-tan-light">Press. Sip. Enjoy.</p>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
