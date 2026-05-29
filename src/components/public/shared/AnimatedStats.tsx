"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Users, BookOpen, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Alumni Aktif" },
  { icon: BookOpen, value: 50, suffix: "+", label: "Program Tersedia" },
  { icon: Award, value: 95, suffix: "%", label: "Tingkat Penempatan" },
  { icon: TrendingUp, value: 200, suffix: "+", label: "Hiring Partner" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

export default function AnimatedStats() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
      {stats.map(({ icon: Icon, value, suffix, label }) => (
        <div key={label} className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-500/10 flex items-center justify-center mx-auto mb-3">
            <Icon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">
            <Counter target={value} suffix={suffix} />
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
        </div>
      ))}
    </div>
  );
}
