"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface BarData {
  label: string;
  value: number;
  comparison?: number;
  comparisonLabel?: string;
}

export function HorizontalBarChart({ data, unit }: { data: BarData[]; unit: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const maxValue = Math.max(...data.map((d) => Math.max(d.value, d.comparison ?? 0)));

  return (
    <div ref={ref} className="space-y-6">
      {data.map((item, i) => (
        <div key={item.label} className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-stone-700">{item.label}</span>
            <span className="font-mono text-sm text-stone-500">
              {item.value.toLocaleString("es-AR", { maximumFractionDigits: 1 })} {unit}
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-3 w-full rounded-full bg-stone-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-emerald-600"
                initial={{ width: 0 }}
                animate={isInView ? { width: `${(item.value / maxValue) * 100}%` } : {}}
                transition={{
                  duration: 0.9,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>
            {item.comparison !== undefined && (
              <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-stone-300"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${(item.comparison / maxValue) * 100}%` } : {}}
                  transition={{
                    duration: 0.9,
                    delay: i * 0.15 + 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </div>
            )}
          </div>
          {item.comparison !== undefined && (
            <div className="flex items-center gap-3 text-xs text-stone-400">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" />
                Los Recentales
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-stone-300" />
                {item.comparisonLabel ?? "Promedio zona nucleo"}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function VerticalBarChart({
  data,
}: {
  data: { label: string; value: number; highlight?: boolean }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div ref={ref} className="flex items-end gap-3 h-48">
      {data.map((item, i) => (
        <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
          <span className="font-mono text-xs text-stone-500">
            {(item.value / 1000).toLocaleString("es-AR", { maximumFractionDigits: 1 })}k
          </span>
          <div className="w-full relative" style={{ height: "100%" }}>
            <motion.div
              className={`absolute bottom-0 w-full rounded-t-md ${
                item.highlight ? "bg-emerald-600" : "bg-stone-200"
              }`}
              initial={{ height: 0 }}
              animate={isInView ? { height: `${(item.value / maxValue) * 100}%` } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </div>
          <span className="text-xs text-stone-500 whitespace-nowrap">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
