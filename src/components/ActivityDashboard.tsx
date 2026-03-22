"use client";

import { useEffect, useState, useRef } from "react";
import { GitBranch, Users, AlertTriangle, CircleDot } from "lucide-react";

const stats = [
  { icon: GitBranch, label: "Active Projects", value: 12, suffix: "" },
  { icon: Users, label: "Contributors", value: 284, suffix: "+" },
  { icon: AlertTriangle, label: "Threats Analyzed", value: 1847, suffix: "" },
  { icon: CircleDot, label: "Open Issues", value: 63, suffix: "" },
];

function useCountUp(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [started, target, duration]);

  return { count, ref };
}

function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
}: (typeof stats)[number]) {
  const { count, ref } = useCountUp(value);

  return (
    <div ref={ref} className="text-center p-6">
      <Icon className="h-5 w-5 text-accent mx-auto mb-3" />
      <div className="text-3xl sm:text-4xl font-bold tabular-nums">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-sm text-muted mt-1">{label}</div>
    </div>
  );
}

export default function ActivityDashboard() {
  return (
    <section className="py-16 px-4">
      <div className="mx-auto max-w-5xl rounded-lg border border-border bg-surface/30">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
