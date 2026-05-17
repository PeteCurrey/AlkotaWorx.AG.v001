"use client";

interface StatItem {
  label: string;
  value: string;
}

interface StatBarProps {
  stats: StatItem[];
}

export default function StatBar({ stats }: StatBarProps) {
  return (
    <div className="w-full bg-pine/30 border border-sage/20 p-6 md:p-8 plywood-edge">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-sage/20">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-1.5 justify-center text-center px-4 ${
              i >= 2 ? "pt-4 md:pt-0" : ""
            } ${i === 1 ? "sm:border-r-0 md:border-r border-sage/20" : ""}`}
          >
            <span className="font-technical text-[10px] text-mist tracking-widest uppercase">
              {stat.label}
            </span>
            <span className="font-display text-2xl md:text-3xl lg:text-4xl text-brass font-normal mt-1">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
