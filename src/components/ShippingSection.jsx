import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import container from "../assets/images/container.png";

gsap.registerPlugin(ScrollTrigger);

export default function ShippingSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const orangeRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      // Heading
      tl.from(headingRef.current, {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })

        // Orange Text
        .from(
          orangeRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.5"
        )

        // Container Image
        .from(
          imageRef.current,
          {
            x: 250,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
          },
          "-=0.4"
        )

        // Small Bounce
        .to(imageRef.current, {
          x: 0,
          duration: 0.4,
          ease: "back.out(1.6)",
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-40"
    >
      <div className="mx-auto flex max-w-[1700px] items-center px-16">

        {/* Left */}
        <div className="w-[80%]">

          <h2
            ref={headingRef}
            className="text-[50px] font-medium leading-[1.05] tracking-[-1px]"
          >
            Connecting the World

            <br />

            <span>
              <span
                ref={orangeRef}
                className="text-[#F7A400]"
              >
                Through Reliable,
              </span>
              <span className="text-black"> Efficient</span>
            </span>

            <br />

            Shipping Solutions.
          </h2>

        </div>

        {/* Right */}
        <div className="relative w-[58%]">

          <img
            ref={imageRef}
            src={container}
            alt=""
            className="relative ml-80 max-w-none"
          />

        </div>

      </div>
    </section>
  );
}