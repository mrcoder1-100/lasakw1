"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface NavItem {
  label: string;
  href: string;
}

interface PillNavProps {
  logo?: React.ReactNode;
  logoAlt?: string;
  items: NavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  theme?: "light" | "dark";
  initialLoadAnimation?: boolean;
  onItemClick?: (index: number, item: NavItem) => void;
}

export default function PillNav({
  logo,
  logoAlt,
  items,
  activeHref = items[0]?.href || "",
  className = "",
  ease = "easeOut",
  baseColor = "#000000",
  pillColor = "#ffffff",
  hoveredPillTextColor = "#ffffff",
  pillTextColor = "#000000",
  theme = "light",
  initialLoadAnimation = false,
  onItemClick,
}: PillNavProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [itemPositions, setItemPositions] = useState<{ left: number; width: number }[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const index = items.findIndex(item => item.href === activeHref);
    if (index !== -1 && mounted) {
      setActiveIndex(index);
    }
  }, [activeHref, items, mounted]);

  useEffect(() => {
    const updatePositions = () => {
      if (containerRef.current) {
        const buttons = containerRef.current.querySelectorAll('[data-nav-item]');
        const positions = Array.from(buttons).map(btn => ({
          left: btn.offsetLeft,
          width: btn.offsetWidth,
        }));
        setItemPositions(positions);
      }
    };

    if (mounted) {
      updatePositions();
      window.addEventListener('resize', updatePositions);
      return () => window.removeEventListener('resize', updatePositions);
    }
  }, [items, mounted]);

  const handleItemClick = (index: number, item: NavItem) => {
    setActiveIndex(index);
    if (onItemClick) {
      onItemClick(index, item);
    }
  };

  const activePosition = itemPositions[activeIndex] || { left: 0, width: 100 };

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center gap-2 ${className}`}
    >
      {/* Logo if provided */}
      {logo && (
        <div className="flex items-center mr-4">
          {logo}
        </div>
      )}

      {/* Pill background */}
      {mounted && itemPositions.length > 0 && (
        <motion.div
          className="absolute rounded-full"
          style={{
            backgroundColor: pillColor,
            height: 42,
          }}
          initial={initialLoadAnimation ? { x: -100, opacity: 0 } : false}
          animate={{
            left: activePosition.left - 12,
            width: activePosition.width + 24,
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            ease: ease.includes("power2") ? [0.25, 0.46, 0.45, 0.94] : ease,
          }}
        />
      )}

      {/* Navigation items */}
      {items.map((item, index) => (
        <button
          key={item.href || index}
          data-nav-item
          onClick={() => handleItemClick(index, item)}
          className={`
            relative px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em]
            transition-all duration-300 z-10
          `}
          style={{
            color: activeIndex === index ? pillTextColor : baseColor,
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
