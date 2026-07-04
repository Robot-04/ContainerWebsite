import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const progressRef = useRef(null);
  const numberRef = useRef(null);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += Math.floor(Math.random() * 8) + 2;

      if (value >= 100) {
        value = 100;
      }

      setProgress(value);

      if (value === 100) {
        clearInterval(interval);

        gsap.to(loaderRef.current, {
          x: "100%",
          duration: 1.2,
          ease: "power4.inOut",
          delay: 0.4,
          onComplete: onComplete,
        });
      }
    }, 60);

    gsap.to(progressRef.current, {
      width: "100%",
      duration: 2.2,
      ease: "power2.out",
    });

  }, []);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] flex flex-col justify-end bg-[#f88a05] px-20 pb-20"
    >
      <div className="mb-10">

        <h1
          ref={numberRef}
          className="text-[160px] font-light leading-none text-white"
        >
          {progress}%
        </h1>

      </div>

      <div className="h-4 w-full rounded-full bg-white/30">

        <div
          ref={progressRef}
          className="h-full w-0 rounded-full bg-white"
        />

      </div>

    </div>
  );
}