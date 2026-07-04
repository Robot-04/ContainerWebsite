import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Metrics() {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const introRef = useRef(null);
  const millionRef = useRef(null);
  const percentRef = useRef(null);
  const countriesRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      tl.from(badgeRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        ease: "back.out(1.7)",
      })

        .from(
          introRef.current,
          {
            opacity: 0,
            y: 60,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.2"
        )

        .from(
          millionRef.current,
          {
            opacity: 0,
            y: 80,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        )

        .from(
          percentRef.current,
          {
            opacity: 0,
            y: 80,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.45"
        )

        .from(
          countriesRef.current,
          {
            opacity: 0,
            y: 80,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.45"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32">
      <div className="mx-auto max-w-[1700px] px-12">

        <div className="border-y border-neutral-200">

          <div className="grid grid-cols-2">

            {/* LEFT */}
            <div className="border-r border-neutral-200">

              {/* Top */}
              <div className="relative h-[430px] border-b border-neutral-200">

                {/* Badge */}
                <div ref={badgeRef} className="pt-12 pl-8">
                  <span className="rounded-full border border-neutral-300 px-5 py-2 text-sm">
                    Key Metrics
                  </span>
                </div>

                {/* Intro */}
                <div
                  ref={introRef}
                  className="absolute bottom-12 left-8"
                >
                  <h2 className="mb-5 text-[40px] font-md tracking-[-2px]">
                    Define Our Excellence
                  </h2>

                  <p className="max-w-[390px] text-lg leading-8 text-black">
                    We believe financial growth begins with trust.
                    <br />
                    That's why we prioritize world-class.
                  </p>
                </div>

              </div>

              {/* Bottom */}
              <div
                ref={percentRef}
                className="flex h-[300px] flex-col justify-end p-8"
              >
                <h2 className="text-[120px] font-md leading-none tracking-[-4px]">
                  99%
                </h2>

                <p className="mt-4 text-lg text-neutral-600">
                  Shipments arrive on time
                </p>
              </div>

            </div>

            {/* RIGHT */}
            <div>

              {/* Top */}
              <div
                ref={millionRef}
                className="flex h-[490px] flex-col justify-between border-b border-neutral-200 p-8"
              >
                <h2 className="mt-40 text-[100px] font-md leading-none tracking-[-5px]">
                  1.5 million
                </h2>

                <p className="max-w-[260px] text-lg leading-8 text-black">
                  handled annually,
                  connecting businesses worldwide.
                </p>
              </div>

              {/* Bottom */}
              <div
                ref={countriesRef}
                className="flex h-[300px] flex-col justify-end p-8"
              >
                <h2 className="text-[110px] font-md leading-none tracking-[-4px]">
                  100+
                </h2>

                <p className="mt-5 max-w-[360px] text-lg leading-8 text-black">
                  Serving 100+ countries, providing global
                  coverage for all your shipping needs.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}