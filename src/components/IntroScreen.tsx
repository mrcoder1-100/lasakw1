"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const targetLasakEdu = "LASAK EDU";
  const targetSubtitle = "OPEN FOR ALL LEARNING NEEDS";
  
  const [lasakEduText, setLasakEduText] = useState("**********");
  const [subtitleText, setSubtitleText] = useState("**************************");
  const [showLasakEdu, setShowLasakEdu] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [lasakDecrypted, setLasakDecrypted] = useState(false);
  const [subtitleDecrypted, setSubtitleDecrypted] = useState(false);
  const robotVideoRef = useRef<HTMLVideoElement>(null);
  
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize with random characters only after mount
  useEffect(() => {
    if (!mounted) return;
    
    const initialLasak = targetLasakEdu.split("").map(c => c === " " ? " " : chars[Math.floor(Math.random() * chars.length)]).join("");
    const initialSubtitle = targetSubtitle.split("").map(c => c === " " ? " " : chars[Math.floor(Math.random() * chars.length)]).join("");
    setLasakEduText(initialLasak);
    setSubtitleText(initialSubtitle);
  }, [mounted]);

  // Decrypt LASAK EDU
  useEffect(() => {
    if (!showLasakEdu) return;

    let iteration = 0;
    const interval = setInterval(() => {
      setLasakEduText(prev => 
        prev.split("").map((char, index) => {
          if (index < iteration) return targetLasakEdu[index];
          if (char === " ") return " ";
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );

      iteration += 1 / 3;
      if (iteration >= targetLasakEdu.length) {
        clearInterval(interval);
        setLasakDecrypted(true);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [showLasakEdu]);

  // Decrypt subtitle
  useEffect(() => {
    if (!showSubtitle) return;

    let iteration = 0;
    const interval = setInterval(() => {
      setSubtitleText(prev => 
        prev.split("").map((char, index) => {
          if (index < iteration) return targetSubtitle[index];
          if (char === " ") return " ";
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );

      iteration += 1 / 2;
      if (iteration >= targetSubtitle.length) {
        clearInterval(interval);
        setSubtitleDecrypted(true);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [showSubtitle]);

  // Start the sequence
  useEffect(() => {
    const timer1 = setTimeout(() => setShowLasakEdu(true), 300);
    const timer2 = setTimeout(() => setShowSubtitle(true), 1300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Speed up robot video
  useEffect(() => {
    if (robotVideoRef.current) {
      robotVideoRef.current.playbackRate = 1.4; // 40% faster
    }
  }, []);

  // When both are decrypted, wait 1.5 sec then fade out
  useEffect(() => {
    if (lasakDecrypted && subtitleDecrypted) {
      const timer3 = setTimeout(() => setFadeOut(true), 1500);
      const timer4 = setTimeout(onComplete, 1500 + 500);
      
      return () => {
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    }
  }, [lasakDecrypted, subtitleDecrypted, onComplete]);

  if (!mounted) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: fadeOut ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      {/* Text stays centered */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-6xl font-black tracking-tight text-lasak-navy sm:text-7xl lg:text-8xl">
            {lasakEduText}
          </h1>
        </motion.div>
        
        {showSubtitle && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6"
          >
            <p className="font-heading text-2xl font-bold text-slate-700 sm:text-3xl">
              {subtitleText}
            </p>
          </motion.div>
        )}
      </div>
      
      {/* Robot shifted to the far right */}
      <motion.div
        initial={{ y: -100, x: 100, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
        className="absolute right-16 flex-shrink-0"
      >
        <video
          ref={robotVideoRef}
          src="/videos/robo-animation-white.mp4"
          autoPlay
          muted
          playsInline
          loop
          className="h-80 w-auto object-contain"
          style={{ mixBlendMode: "multiply" }}
        />
      </motion.div>
    </motion.div>
  );
}
