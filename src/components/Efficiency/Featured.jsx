import { ArrowRight } from "lucide-react";
import portImage from "../../assets/images/port.jpg";

export default function FeatureCard() {
  return (
    <div className="relative h-[560px] overflow-hidden rounded-[32px] bg-[#f6f6f6] p-12">

      {/* Top */}

      <div className="flex justify-between">

        <h2 className="max-w-[760px] text-[40px] font-medium  leading-tight tracking-[-1.5px]">

          Seamless container handling
          <br />

          across a
          <span className="text-neutral-400">
            {" "}global network, ensuring
            <br />
            reliable and efficient delivery.
          </span>

        </h2>

        <button className="flex h-14 items-center gap-3 rounded-full bg-[#F7A400] px-8 text-black transition hover:scale-105">
          Learn More
          <ArrowRight size={18} />
        </button>

      </div>

      {/* Image */}

      <img
        src={portImage}
        alt=""
        className="absolute bottom-8 left-12 h-48 w-48 rounded-[24px] object-cover"
      />

      {/* Number */}

      <h1 className="absolute bottom-8 right-10 text-7xl font-light">
        02
      </h1> 

    </div>
  );
}