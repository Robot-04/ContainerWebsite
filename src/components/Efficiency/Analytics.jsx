import analytics from "../../assets/images/chart.webp";
import { ChartColumn } from "lucide-react";

export default function AnalyticsCard() {
  return (
    <div className="h-[560px] rounded-[32px] bg-[#f6f6f6] p-8">

      <p className="text-sm text-neutral-500">
        Optimize Your Shipping with
      </p>

      <h4 className="mb-8 text-xl font-semibold">
        Data-Driven Insights
      </h4>

      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
          <ChartColumn size={22} />
        </div>

        <h2 className="text-[44px] font-light">
          Shipment analytics
        </h2>

      </div>

      <img
        src={analytics}
        alt=""
        className="w-full rounded-3xl"
      />

    </div>
  );
}