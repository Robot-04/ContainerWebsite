import { ArrowRight } from "lucide-react";

export default function ShippingCard({ item }) {
  return (
    <div className="flex flex-col items-center w-full rounded-[32px] p-6 ">

      {/* Main Feature Display Card */}
      <div className="relative h-[320px] w-full max-w-[430px] overflow-hidden rounded-[24px]">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/20" />

        {/* Number */}
        <span className="absolute left-6 top-5 text-5xl font-light text-white">
          {item.id}
        </span>

        {/* Title */}
        <h3 className="absolute bottom-6 left-6 text-4xl font-light text-white">
          {item.title}
        </h3>
      </div>

      {/* Copy Text Information Content Block */}
      <div className="mt-8 text-center max-w-[550px]">
        <p className="text-base sm:text-lg leading-relaxed text-neutral-600">
          {item.description}{" "}
          <span className="font-semibold text-black block mt-1">
            {item.highlight}
          </span>
        </p>

        <button className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#F7A400] px-6 py-3 text-base font-medium text-black transition-all duration-300 hover:scale-105 shadow-sm">
          Learn More
          <ArrowRight size={18} />
        </button>
      </div>

    </div>
  );
}