import {
  ArrowRight,
  Home,
  Box,
  ClipboardList,
  CircleDollarSign,
  CircleUserRound,
  MapPin,
} from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  {
    title: "Home",
    icon: Home,
  },
  {
    title: "Services",
    icon: Box,
  },
  {
    title: "Tracking",
    icon: ClipboardList,
  },
  {
    title: "Pricing",
    icon: CircleDollarSign,
  },
  {
    title: "About Us",
    icon: CircleUserRound,
  },
];

export default function Footer() {
  const footerRef = useRef(null);
  const bgRef = useRef(null);
  const searchRef = useRef(null);
  const buttonRef = useRef(null);
  const headingRef = useRef(null);
  const navRef = useRef(null);
  const dividerRef = useRef(null);
  const officeRef = useRef(null);
  const addressRef = useRef(null);
  const contactRef = useRef(null);
  const copyrightRef = useRef(null);
  
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // Initial Footer Height starts minimized
      gsap.set(bgRef.current, {
        height: "120px",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl
        // 1. First, the footer background expands fully to 100% height
        .to(bgRef.current, {
          height: "100%",
          duration: 1.2,
          ease: "power4.inOut",
        })

        // 2. After the background finishes growing, the content animations start
        // Search bar enters
        .from(searchRef.current, {
          x: -80,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        })

        // Button enters at the same time as the search bar
        .from(
          buttonRef.current,
          {
            x: 80,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "<"
        )

        // Main heading reveals
        .from(
          headingRef.current,
          {
            y: 60,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.2"
        )

        // Navigation list items fade up
        .from(
          navRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.5,
          },
          "-=0.3"
        )

        // Minimalist layout divider line draws out
        .from(
          dividerRef.current,
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.2"
        )

        // Staggered presentation for office address info columns
        .from(
          [officeRef.current, addressRef.current, contactRef.current],
          {
            y: 50,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.2"
        )

        // Huge backdrop copyright text rises into absolute baseline placement
        .from(
          copyrightRef.current,
          {
            y: 100,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3"
        );

    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative overflow-hidden text-white">

      {/* Animated Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-black origin-bottom"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1800px] px-14 pt-16 pb-52">

        {/* Top bar row layout container */}
        <div className="mb-16 flex items-center justify-between">

          {/* Search Location badge */}
          <div
            ref={searchRef}
            className="flex h-14 items-center gap-3 rounded-full bg-[#3B3B3B] px-6"
          >
            <MapPin size={16} strokeWidth={1.8} />
            <span className="text-sm text-gray-200">Search Location</span>
            <span className="text-sm">Yogyakarta, Indonesia</span>
          </div>

          {/* Request A Quote Action Button */}
          <button
            ref={buttonRef}
            className="flex h-14 items-center gap-3 rounded-full bg-[#F7A400] px-8 text-black transition hover:scale-105"
          >
            Request A Quote
            <ArrowRight size={18} />
          </button>

        </div>

        {/* Heading & Nav Row block */}
        <div
          ref={headingRef}
          className="mb-14 flex items-end justify-between"
        >
          <h2 className="max-w-[600px] text-[80px] font-light leading-[0.95] tracking-[-3px]">
            Ready to Ship with
            <br />
            <span className="mt-5 block">Confidence?</span>
          </h2>

          {/* Navigation Links */}
          <nav ref={navRef}>
            <ul className="flex gap-10">
              {navItems.map(({ title, icon: Icon }) => (
                <li key={title}>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm text-white/90 hover:text-[#F7A400] transition-colors"
                  >
                    <Icon size={16} />
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Decorative Divider Element Line */}
        <div
          ref={dividerRef}
          className="mb-14 border-b border-white/15"
        />

        {/* Bottom Metadata grid columns */}
        <div className="grid grid-cols-3 gap-8">

          {/* Head office corporate information column block */}
          <div ref={officeRef}>
            <h4 className="mb-8 text-2xl font-light">Head office</h4>
            <p className="leading-9 text-white/45">
              SchnellTransport AG
              <br />
              Frachtweg 15
              <br />
              10115 Berlin
              <br />
              Deutschland
            </p>
          </div>

          {/* Visitor address details column block */}
          <div ref={addressRef}>
            <h4 className="mb-8 text-2xl font-light">Postal & Visitor address</h4>
            <p className="leading-9 text-white/45">
              SchnellTransport AG
              <br />
              Frachtweg 15
              <br />
              10115 Berlin
              <br />
              Deutschland
            </p>
          </div>

          {/* Primary channels communications content info column block */}
          <div ref={contactRef}>
            <div className="mb-12">
              <p className="mb-3 text-xl">Email</p>
              <h3 className="text-[36px] font-light text-white/60">
                info@swiftcontainers.com
              </h3>
            </div>

            <div>
              <p className="mb-3 text-xl">Phone</p>
              <h3 className="text-[36px] font-light text-white/60">
                +49 22 520 899
              </h3>
            </div>
          </div>

        </div>

      </div>

      {/* Large visual backdrop text element */}
      <h1
        ref={copyrightRef}
        className="pointer-events-none absolute bottom-[-1px] left-0 pb-10 text-[205px] font-medium leading-none tracking-[-8px] text-white/[0.10]"
      >
        @2026 Copyright
      </h1>

    </footer>
  );
}