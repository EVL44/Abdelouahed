"use client";
import CountUp from "react-countup";
import { stats } from "@/lib/data";

function Stats() {
  return (
    <section className="container mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-surface/10 bg-surface/10">
        {stats.map((stat) => (
          <div key={stat.text} className="bg-surface-foreground p-6 xl:p-8 flex flex-col gap-2">
            <div className="text-4xl xl:text-5xl font-extrabold text-accent">
              <CountUp end={stat.num} duration={3} delay={1} />
              {stat.suffix}
            </div>
            <p className="text-sm leading-snug text-surface/70">{stat.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
