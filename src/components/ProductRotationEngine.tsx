"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Product } from "@/app/data/products";

interface ProductRotationEngineProps {
  product: Product;
  isIntroActive?: boolean;
}

export default function ProductRotationEngine({ product, isIntroActive = false }: ProductRotationEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(1);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Interaction and autoplay logic
  const [isPlaying, setIsPlaying] = useState(true);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startFrameRef = useRef(1);
  const autoplayTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoplayTimer = () => {
    if (autoplayTimeoutRef.current) {
      clearTimeout(autoplayTimeoutRef.current);
    }
    autoplayTimeoutRef.current = setTimeout(() => {
      setIsPlaying(true);
    }, 2000); // Resume autoplay after 2 seconds of inactivity
  };

  const stopAutoplayTimer = () => {
    if (autoplayTimeoutRef.current) {
      clearTimeout(autoplayTimeoutRef.current);
    }
    setIsPlaying(false);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (product.videoPath || !isLoaded) return;
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    startFrameRef.current = currentFrame;
    stopAutoplayTimer();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - startXRef.current;
    const sensitivity = 6; // Pixels dragged per frame rotation
    const frameDelta = Math.floor(deltaX / sensitivity);
    
    let nextFrame = startFrameRef.current - frameDelta;
    const total = product.totalFrames;
    nextFrame = ((nextFrame - 1) % total) + 1;
    if (nextFrame <= 0) nextFrame += total;
    
    setCurrentFrame(nextFrame);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
    startAutoplayTimer();
  };

  const handlePointerCancel = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
    startAutoplayTimer();
  };

  useEffect(() => {
    return () => {
      if (autoplayTimeoutRef.current) {
        clearTimeout(autoplayTimeoutRef.current);
      }
    };
  }, []);


  const handleVideoCanPlay = useCallback(() => {
    setIsLoaded(true);
    setLoadingProgress(100);
  }, []);

  // Check if video is already loaded (handles fast browser caching)
  useEffect(() => {
    if (!product.videoPath) return;
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 2) {
      handleVideoCanPlay();
      return;
    }

    const checkState = () => {
      if (video.readyState >= 2) {
        handleVideoCanPlay();
      }
    };

    video.addEventListener("loadeddata", checkState);
    video.addEventListener("canplay", checkState);
    return () => {
      video.removeEventListener("loadeddata", checkState);
      video.removeEventListener("canplay", checkState);
    };
  }, [product.videoPath, handleVideoCanPlay]);

  // Video playback controller to sync with intro screen and bypass autoplay policy
  useEffect(() => {
    if (!product.videoPath) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    if (isIntroActive || !isLoaded) {
      video.pause();
      if (video.readyState >= 1) {
        video.currentTime = 0;
      }
    } else {
      video.play().catch((err) => {
        console.log("Video play error, retrying...", err);
      });
    }
  }, [isIntroActive, isLoaded, product.videoPath]);

  // Pre-cache images whenever the product changes
  useEffect(() => {
    let active = true;

    // Reset states asynchronously to avoid synchronous cascading renders warning
    Promise.resolve().then(() => {
      if (active) {
        setIsLoaded(false);
        setLoadingProgress(0);
        setCurrentFrame(1);
      }
    });

    imagesRef.current = [];

    if (product.videoPath) {
      return () => {
        active = false;
      };
    }

    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    const total = product.totalFrames;

    for (let i = 1; i <= total; i++) {
      const img = new Image();
      img.src = `/images/${product.folderPath}/${i}.${product.fileExtension}?v=2k`;

      img.onload = () => {
        if (!active) return;
        loadedCount++;
        const pct = Math.round((loadedCount / total) * 100);
        setLoadingProgress(pct);
        if (loadedCount === total) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        if (!active) return;
        loadedCount++;
        const pct = Math.round((loadedCount / total) * 100);
        setLoadingProgress(pct);
        if (loadedCount === total) {
          setIsLoaded(true);
        }
      };

      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;

    return () => {
      active = false;
    };
  }, [product]);

  // Main Canvas Render function
  const renderCanvas = useCallback((frameNum: number) => {
    if (product.videoPath) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Size the backing store to match the physical resolution of the screen
    const physicalWidth = Math.round(rect.width * dpr);
    const physicalHeight = Math.round(rect.height * dpr);

    if (canvas.width !== physicalWidth || canvas.height !== physicalHeight) {
      canvas.width = physicalWidth;
      canvas.height = physicalHeight;
    }

    // Clear Canvas using physical dimensions
    ctx.clearRect(0, 0, physicalWidth, physicalHeight);

    // Frame bounds check
    const frameIndexBounded = Math.max(1, Math.min(product.totalFrames, frameNum));
    const img = imagesRef.current[frameIndexBounded - 1];

    if (img && img.complete && img.naturalWidth > 0) {
      // Draw Loaded Image (Cover Fit to fill the physical screen pixels completely)
      const scale = Math.max(physicalWidth / img.naturalWidth, physicalHeight / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      const x = (physicalWidth - w) / 2;
      const y = (physicalHeight - h) / 2;

      // Enable highest quality image scaling on canvas
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Draw directly on the high-DPI canvas backing store
      ctx.drawImage(img, x, y, w, h);
    }
  }, [product]);

  // Drawing effect triggered by changes in frame or loading status
  useEffect(() => {
    if (product.videoPath) return;
    requestAnimationFrame(() => renderCanvas(currentFrame));
  }, [currentFrame, isLoaded, renderCanvas, product.videoPath]);

  // Resize Listener
  useEffect(() => {
    if (product.videoPath) return;
    const handleResize = () => {
      renderCanvas(currentFrame);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentFrame, renderCanvas, product.videoPath]);

  // Autoplay animation loop (plays like a video)
  useEffect(() => {
    if (product.videoPath) return;
    if (!isLoaded || isIntroActive || !isPlaying) return;

    let lastTime = performance.now();
    const fps = 45; // Smooth 45 FPS playback speed (slightly faster)
    const frameInterval = 1000 / fps;
    let animationFrameId: number;

    const animate = (time: number) => {
      const delta = time - lastTime;
      if (delta >= frameInterval) {
        setCurrentFrame((prev) => {
          // Loop back to 1 when totalFrames is exceeded
          const next = prev + Math.floor(delta / frameInterval);
          return ((next - 1) % product.totalFrames) + 1;
        });
        lastTime = time - (delta % frameInterval);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoaded, product.totalFrames, isIntroActive, isPlaying, product.videoPath]);



  return (
    <div 
      className="relative w-full h-full bg-black flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
      style={{ touchAction: "none" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      {/* Loading / Pre-caching Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full text-brand-cyan animate-spin" viewBox="0 0 100 100">
              <circle className="text-white/10" strokeWidth="6" stroke="currentColor" fill="none" r="38" cx="50" cy="50" />
              <circle 
                className="text-brand-cyan" 
                strokeWidth="6" 
                strokeDasharray={2 * Math.PI * 38} 
                strokeDashoffset={2 * Math.PI * 38 * (1 - loadingProgress / 100)} 
                strokeLinecap="round" 
                stroke="currentColor" 
                fill="none" 
                r="38" 
                cx="50" 
                cy="50" 
              />
            </svg>
          </div>
        </div>
      )}

      {/* Full-screen canvas container */}
      <div className="w-full h-full relative z-10 flex items-center justify-center bg-black overflow-hidden">
        {product.videoPath ? (
          <video
            ref={videoRef}
            src={product.videoPath}
            autoPlay
            preload="auto"
            loop
            muted
            playsInline
            onLoadedData={handleVideoCanPlay}
            className="w-full h-full object-cover pointer-events-none"
            style={{ transform: "scale(1.15) translate(1.5%, 3%)", transformOrigin: "center" }}
          />
        ) : (
          <canvas 
            ref={canvasRef} 
            className="w-full h-full block pointer-events-none"
          />
        )}
      </div>
    </div>
  );
}
