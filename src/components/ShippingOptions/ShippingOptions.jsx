import ShippingStack from "./ShippingStack";
import { shippingData } from "./shippingData";

export default function ShippingOptions() {
  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-[1700px] px-12">

        {/* Section Heading */}
        <div className="pb-24 text-center">

          <h2 className="text-[72px] font-medium leading-tight tracking-[-2px]">

            Explore our flexible shipping options

            <br />

            for{" "}
            <span className="text-neutral-400">
              every need in the world
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-[700px] text-xl leading-relaxed text-black">
            Whether you're shipping by sea, land, or air, we offer a variety of
            reliable and efficient shipping solutions to suit your cargo
            requirements.
          </p>

        </div>

        {/* Shipping Cards */}
        <ShippingStack data={shippingData} />

      </div>
    </section>
  );
}