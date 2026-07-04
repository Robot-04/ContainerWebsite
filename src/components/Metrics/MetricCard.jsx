export default function MetricCard({ item, intro = false }) {
  if (intro) {
    return (
      <div className="flex h-full flex-col justify-center p-14">
        <h2 className="mb-6 text-[52px] font-light leading-tight tracking-[-1px]">
          {item.title}
        </h2>

        <p className="max-w-[420px] text-lg leading-8 text-neutral-600">
          {item.description}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center p-14">
      <h2 className="mb-8 text-[92px] font-light leading-none tracking-[-3px]">
        {item.value}
      </h2>

      <p className="max-w-[360px] text-lg leading-8 text-neutral-600">
        {item.description}
      </p>
    </div>
  );
}