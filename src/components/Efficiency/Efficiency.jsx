import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import FeatureCard from "./Featured";
import AnalyticsCard from "./Analytics";
import Logos from "./logo";

gsap.registerPlugin(ScrollTrigger);

export default function Efficiency() {
  const sectionRef = useRef(null);
  const featureRef = useRef(null);
  const analyticsRef = useRef(null);
  const logosWrapperRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      // Feature Card
      tl.from(featureRef.current, {
        opacity: 0,
        y: 80,
        scale: 0.96,
        duration: 0.9,
        ease: "power3.out",
      })

        // Analytics Card
        .from(
          analyticsRef.current,
          {
            opacity: 0,
            y: 80,
            scale: 0.96,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.45"
        )

        // Logos Section
        .from(
          logosWrapperRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.2"
        )

        // Individual Logos
        .from(
          ".logo-item",
          {
            opacity: 0,
            y: 40,
            scale: 0.8,
            stagger: 0.12,
            duration: 0.5,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-[1700px] px-12">

        {/* Badge */}
        <div className="mb-10">
          <span className="rounded-full border border-neutral-300 px-5 py-2 text-sm">
            Efficiency in Action
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-12 gap-6">

          <div
            ref={featureRef}
            className="col-span-8"
          >
            <FeatureCard />
          </div>

          <div
            ref={analyticsRef}
            className="col-span-4"
          >
            <AnalyticsCard />
          </div>

        </div>

        <div ref={logosWrapperRef}>
          <Logos />
        </div>

      </div>
    </section>
  );
}