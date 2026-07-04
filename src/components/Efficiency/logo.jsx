import dhl from "../../assets/logos/dhl.png";
import panalpina from "../../assets/logos/panalpina.png";
import fedex from "../../assets/logos/fedex.png";
import maersk from "../../assets/logos/maersk.png";
import msc from "../../assets/logos/msc.png";
import cargill from "../../assets/logos/cargill.png";
import cmacgm from "../../assets/logos/cmacgm.png";

const logos = [
  { src: dhl, alt: "DHL", className: "h-30 grayscale" },
  { src: panalpina, alt: "Panalpina", className: "h-12 grayscale" },
  { src: fedex, alt: "FedEx", className: "h-30 grayscale" },
  { src: maersk, alt: "Maersk", className: "h-30 grayscale" },
  { src: msc, alt: "MSC", className: "h-30 grayscale" },
  { src: cargill, alt: "Cargill", className: "h-22 grayscale" },
  { src: cmacgm, alt: "CMA CGM", className: "h-30 grayscale" },
];

export default function Logos() {
  return (
    <div className="mt-20 border-t border-neutral-200 pt-14">
      <p className="mb-14 text-lg text-neutral-700">
        These logos represent our commitment to quality and reliability
        across industries.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-10">
        {logos.map((logo) => (
          <img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            className={`logo-item ${logo.className} w-auto object-contain opacity-70`}
          />
        ))}
      </div>
    </div>
  );
}