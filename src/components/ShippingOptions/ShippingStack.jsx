import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ShippingCard from "./ShippingCard";

gsap.registerPlugin(ScrollTrigger);

export default function ShippingStack({ data }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current;
      const validCards = cards.filter(Boolean);

      // 1. Initial State: Center everything exactly on top of each other.
      // Card 0 starts visible (opacity: 1), all others are hidden (opacity: 0).
      validCards.forEach((card, idx) => {
        gsap.set(card, {
          y: 0,
          scale: 1,
          opacity: idx === 0 ? 1 : 0,
          zIndex: validCards.length - idx,
        });
      });

      // 2. Continuous Scroll Layer Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${validCards.length * 1000}`,
          pin: true,
          scrub: 0.7,
        },
      });

      // Loop to cleanly swap individual visibility layers sequentially
      for (let i = 0; i < validCards.length - 1; i++) {
        // Current active card slides out and fades completely away
        tl.to(validCards[i], {
          y: -600,
          opacity: 0,
          duration: 1,
        });

        // Next card fades up from a small position offset into absolute focus
        const nextCard = validCards[i + 1];
        tl.fromTo(
          nextCard,
          {
            y: 60,       // Starts slightly lower for a premium entry feel
            opacity: 0,  // Starts completely invisible
          },
          {
            y: 0,
            opacity: 1,  // Becomes fully visible as card 0 leaves
            duration: 1,
          },
          "<" // Runs perfectly at the same time
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [data]);

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Centered stack bounding frame */}
      <div className="relative w-[650px] h-[650px] flex justify-center items-start">
        {data.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => { if (el) cardsRef.current[index] = el; }}
            className="absolute top-0 w-full"
          >
            <ShippingCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}