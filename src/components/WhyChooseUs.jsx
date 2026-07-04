import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import image1 from "../assets/images/wc1.jpg";
import image2 from "../assets/images/wc2.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const image1Ref = useRef(null);
  const image2Ref = useRef(null);
  const headingRef = useRef(null);
  const revealRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.from(image1Ref.current, {
        y: 80,
        opacity: 0,
        scale: 0.85,
        duration: 0.7,
        ease: "back.out(1.7)",
      })
        .from(
          image2Ref.current,
          {
            y: 80,
            opacity: 0,
            scale: 0.85,
            duration: 0.7,
            ease: "back.out(1.7)",
          },
          "-=0.35"
        )
        .from(
          headingRef.current,
          {
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .to(revealRef.current, {
          clipPath: "inset(0 0% 0 0)",
          duration: 3,
          ease: "power2.out",
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white text-black pt-20 pb-24 px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-7xl mx-auto pb-16 border-b border-[#E5E7EB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left */}
          <div className="lg:col-span-4 pt-2">
            <span className="inline-block px-4 py-1.5 text-xs border rounded-full">
              Why Choose Us
            </span>
          </div>

          {/* Right */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            {/* Images */}
            <div className="flex gap-5">
              <div
                ref={image1Ref}
                className="w-[170px] h-[170px] sm:w-[200px] sm:h-[200px] overflow-hidden rounded-[2rem]"
              >
                <img
                  src={image1}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                ref={image2Ref}
                className="w-[170px] h-[170px] sm:w-[200px] sm:h-[200px] overflow-hidden rounded-[2rem]"
              >
                <img
                  src={image2}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Heading */}
            <div
              ref={headingRef}
              className="relative inline-block max-w-3xl"
            >
              {/* Gray Text */}
              <h2 className="text-4xl sm:text-5xl lg:text-[52px] leading-[1.15] tracking-tight text-[#8E8E93]">
                We deliver more than cargo—we deliver trust,

                peace of mind, and exceptional value
              </h2>

              {/* Black Reveal */}
              <div
                ref={revealRef}
                className="absolute left-0 top-0 overflow-hidden max-w-[900px]"
                style={{
                  clipPath: "inset(0 100% 0 0)",
                }}
              >
                <h2 className="text-4xl sm:text-5xl lg:text-[52px] leading-[1.15] tracking-tight text-black ">
                  We deliver more than cargo—we <br /> deliver trust,
                  {/* </br> */}
                </h2>
              </div>
              
              {/* <div
                ref={revealRef}
                className="absolute left-0 top-15 overflow-hidden max-w-[900px]"
                style={{
                  clipPath: "inset(0 100% 0 0)",
                }}
              >
                <h2 className="text-4xl sm:text-5xl lg:text-[52px] leading-[1.15] tracking-tight text-black whitespace-nowrap">
                  deliver trust,
                  
                </h2>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}