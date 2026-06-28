import { motion } from "motion/react";
import { useState, useEffect } from "react";

// The Loader component displays a loading screen before the main content appears
// It takes an 'onComplete' function as a prop, which is called when loading finishes
export const Loader = ({ onComplete, ...rest }: { onComplete: () => void } & any) => {
  // State to track the loading progress (0 to 100)
  const [progress, setProgress] = useState(0);
  // State to trigger the appearance of the ".dev" suffix after progress reaches 100
  const [showDev, setShowDev] = useState(false);

  // Effect to simulate the loading progress
  useEffect(() => {
    // Create an interval that increments the progress every 30ms
    const interval = setInterval(() => {
      setProgress((prev) => {
        // If progress reaches 100%, stop the interval and show the ".dev" text
        if (prev >= 100) {
          clearInterval(interval);
          setShowDev(true);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    
    // Clean up the interval when the component unmounts
    return () => clearInterval(interval);
  }, []);

  // Effect to handle the transition out of the loader
  useEffect(() => {
    if (showDev) {
      // Wait 800ms after showing ".dev" before calling onComplete to hide the loader
      const timer = setTimeout(onComplete, 800); 
      return () => clearTimeout(timer);
    }
  }, [showDev, onComplete]);

  return (
    // The main container for the loader, covering the entire screen
    <motion.div
      initial={{ opacity: 1 }}
      // When the component exits, it fades out and blurs
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111]"
    >
      <div className="relative font-bold text-7xl md:text-9xl tracking-tighter select-none flex">
        {/* Base Layer: Faded text in the background */}
        <span className="text-fg/10">Sharkie</span>
        
        {/* Foreground Layer (Wave Fill): Text that fills up based on progress */}
        <div 
          className="absolute inset-0 text-fg overflow-hidden"
          style={{
            // Use an SVG mask to create a wave effect that moves up as progress increases
            maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0 ${100 - progress} Q 25 ${80 - progress} 50 ${100 - progress} T 100 ${100 - progress} V 100 H 0 Z' fill='black'/%3E%3C/svg%3E")`,
            maskSize: '100% 100%',
          }}
        >
          Sharkie
        </div>

        {/* .dev Suffix: Animates in after progress reaches 100% */}
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: showDev ? 1 : 0, x: showDev ? 0 : -20 }}
          className="text-accent"
        >
          .dev
        </motion.span>
      </div>
      
      {/* Percentage display below the main text */}
      <div className="mt-6 text-sm text-muted font-mono">
        loading... {progress} %
      </div>
    </motion.div>
  );
};
