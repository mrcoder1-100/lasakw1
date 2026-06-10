"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface NavItem {
  label: string;
  href: string;
}

interface GooeyNavProps {
  items: NavItem[];
  activeIndex?: number;
  initialActiveIndex?: number;
  onItemClick?: (index: number, item: NavItem) => void;
  particleCount?: number;
  particleDistances?: [number, number];
  particleR?: number;
  animationTime?: number;
  timeVariance?: number;
  colors?: number[];
}

const palette = ["#0B1F4D", "#132D66", "#3E5FA8", "#0F172A"];

export default function GooeyNav({
  items,
  activeIndex: externalActiveIndex,
  initialActiveIndex = 0,
  onItemClick,
  particleCount = 22,
  particleDistances = [150, 32],
  particleR = 150,
  animationTime = 850,
  timeVariance = 420,
  colors = [1, 2, 3, 1, 2, 3, 1, 4],
}: GooeyNavProps) {
  const burstPadX = 220;
  const burstPadY = 180;
  const [internalActiveIndex, setInternalActiveIndex] = useState(initialActiveIndex);
  const [burstKey, setBurstKey] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [itemPositions, setItemPositions] = useState<{ left: number; width: number }[]>([]);
  const activeIndex = externalActiveIndex ?? internalActiveIndex;

  useEffect(() => {
    const updatePositions = () => {
      if (!containerRef.current) return;

      const buttons = containerRef.current.querySelectorAll<HTMLButtonElement>("[data-nav-item]");
      setItemPositions(
        Array.from(buttons).map((button) => ({
          left: button.offsetLeft,
          width: button.offsetWidth,
        }))
      );
    };

    updatePositions();
    window.addEventListener("resize", updatePositions);
    return () => window.removeEventListener("resize", updatePositions);
  }, [items]);

  const handleItemClick = (index: number, item: NavItem) => {
    if (typeof externalActiveIndex !== "number") {
      setInternalActiveIndex(index);
    }
    setBurstKey((current) => current + 1);
    onItemClick?.(index, item);
  };

  const activePosition = itemPositions[activeIndex] ?? itemPositions[0] ?? { left: 0, width: 100 };
  const burstDuration = (animationTime + timeVariance) / 1000;

  const particles = useMemo(() => {
    const [maxDistance, minDistance] = particleDistances;

    return Array.from({ length: particleCount }, (_, index) => {
      const progress = particleCount === 1 ? 0.5 : index / (particleCount - 1);
      const angle = (Math.PI * 2 * index) / particleCount - Math.PI / 2;
      const distance =
        minDistance + (maxDistance - minDistance) * (0.35 + 0.65 * Math.abs(Math.sin(progress * Math.PI * 1.5)));
      const size = Math.max(16, particleR * (0.13 + ((index % 5) + 1) / 28));
      const colorIndex = colors[index % colors.length] ?? 1;

      return {
        angle,
        distance,
        size,
        color: palette[(Math.max(1, colorIndex) - 1) % palette.length],
        duration: (animationTime + (index % 4) * (timeVariance / 3)) / 1000,
      };
    });
  }, [animationTime, colors, particleCount, particleDistances, particleR, timeVariance]);

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id="gooey-nav-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <nav className="relative z-10 flex items-center gap-1 overflow-visible rounded-full border border-lasak-steel/80 bg-white/92 px-2 py-2 shadow-sm backdrop-blur">
        <motion.div
          className="pointer-events-none absolute top-1/2 z-0 h-[42px] -translate-y-1/2 rounded-full"
          initial={false}
          animate={{
            left: activePosition.left - 10,
            width: activePosition.width + 20,
          }}
          transition={{
            duration: animationTime / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            background: "linear-gradient(135deg, #0B1F4D 0%, #132D66 52%, #111111 100%)",
            boxShadow: "0 10px 24px rgba(11, 31, 77, 0.22)",
          }}
        />

        <div
          className="pointer-events-none absolute z-[1]"
          style={{
            left: -burstPadX,
            right: -burstPadX,
            top: -burstPadY,
            bottom: -burstPadY,
            filter: "url(#gooey-nav-filter)",
          }}
        >
          <AnimatePresence mode="wait">
            {burstKey !== null && (
              <motion.div
                key={burstKey}
                className="absolute top-1/2 -translate-y-1/2"
                style={{
                  left: burstPadX + activePosition.left + activePosition.width / 2,
                }}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: burstDuration }}
              >
                <motion.span
                  className="absolute rounded-full"
                  style={{
                    width: 88,
                    height: 88,
                    marginLeft: -44,
                    marginTop: -44,
                    background:
                      "radial-gradient(circle, rgba(19,45,102,0.96) 0%, rgba(11,31,77,0.88) 46%, rgba(11,31,77,0) 78%)",
                  }}
                  initial={{ opacity: 0.95, scale: 0.22 }}
                  animate={{ opacity: 0, scale: 2.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: burstDuration, ease: [0.16, 1, 0.3, 1] }}
                />
                {particles.map((particle, index) => (
                  <motion.span
                    key={`${burstKey}-${index}`}
                    className="absolute rounded-full"
                    style={{
                      backgroundColor: particle.color,
                      width: particle.size,
                      height: particle.size,
                      marginLeft: -particle.size / 2,
                      marginTop: -particle.size / 2,
                      opacity: 1,
                    }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.7 }}
                    animate={{
                      x: Math.cos(particle.angle) * particle.distance,
                      y: Math.sin(particle.angle) * particle.distance,
                      opacity: 0,
                      scale: 0.18,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: particle.duration,
                      ease: [0.2, 0.8, 0.2, 1],
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {items.map((item, index) => (
          <button
            key={item.href || index}
            data-nav-item
            onClick={() => handleItemClick(index, item)}
            className={`relative z-10 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
              activeIndex === index ? "text-white" : "text-lasak-navy hover:text-[#111111]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
