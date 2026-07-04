import { ArrowUpRight } from "lucide-react";
import heroImage from "../assets/images/bg2.jpg"; // Change according to your path
import Navbar from "./Navbar";

export default function Hero() {
  return (
    <section className="px-4 pt-4">
      <div className="relative h-[90vh] overflow-hidden rounded-[32px]">
        {/* Background */}
        <img
          src={heroImage}
          alt="Hero"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Very Light Overlay */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Navbar */}
        {/* <Navbar /> */}

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between px-14 pb-12 pt-40">
          {/* Heading */}
          <div>
            <h1 className="max-w-[650px] text-[92px] font-thin leading-[0.95] tracking-[-5px] text-white">
              Global Freight.
              <br />
              Done Right.
            </h1>
          </div>

          {/* Bottom */}
          <div className="flex items-end justify-between">
            <p className="max-w-[340px] text-[19px]  font-thin leading-[1.45] text-white/90">
              Reliable, fast, and cost-effective solutions for all <span className="font-semibold">your cargo needs.</span>
            </p>

            <button className="flex h-15 w-15 items-center justify-center rounded-full bg-white transition duration-300 hover:scale-105">
              <ArrowUpRight
                size={28}
                strokeWidth={2}
                className="text-black"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}