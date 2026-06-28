import { motion } from "motion/react";

// --- SVG Shape Definitions ---
// These components define the raw SVG paths for various 3D-looking wireframe shapes.
// They use 'currentColor' for stroke so they inherit the text color of their parent container.

const WireframeSphere = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className={className}>
    <circle cx="50" cy="50" r="48" />
    <ellipse cx="50" cy="50" rx="48" ry="16" />
    <ellipse cx="50" cy="50" rx="48" ry="32" />
    <ellipse cx="50" cy="50" rx="16" ry="48" />
    <ellipse cx="50" cy="50" rx="32" ry="48" />
    <line x1="50" y1="2" x2="50" y2="98" />
    <line x1="2" y1="50" x2="98" y2="50" />
  </svg>
);

const WireframeCylinder = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className={className}>
    <ellipse cx="50" cy="15" rx="40" ry="10" />
    <ellipse cx="50" cy="85" rx="40" ry="10" />
    <line x1="10" y1="15" x2="10" y2="85" />
    <line x1="90" y1="15" x2="90" y2="85" />
    <line x1="30" y1="15" x2="30" y2="85" />
    <line x1="50" y1="15" x2="50" y2="85" />
    <line x1="70" y1="15" x2="70" y2="85" />
    <ellipse cx="50" cy="38" rx="40" ry="10" />
    <ellipse cx="50" cy="62" rx="40" ry="10" />
  </svg>
);

const WireframeCube = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className={className}>
    <polygon points="30,30 70,30 70,70 30,70" />
    <polygon points="45,15 85,15 85,55 45,55" />
    <line x1="30" y1="30" x2="45" y2="15" />
    <line x1="70" y1="30" x2="85" y2="15" />
    <line x1="70" y1="70" x2="85" y2="55" />
    <line x1="30" y1="70" x2="45" y2="55" />
    {/* Grid lines */}
    <line x1="50" y1="30" x2="50" y2="70" />
    <line x1="30" y1="50" x2="70" y2="50" />
    <line x1="65" y1="15" x2="65" y2="55" />
    <line x1="45" y1="35" x2="85" y2="35" />
    <line x1="40" y1="22.5" x2="80" y2="22.5" />
    <line x1="60" y1="22.5" x2="60" y2="62.5" />
    <line x1="40" y1="22.5" x2="40" y2="62.5" />
    <line x1="40" y1="62.5" x2="80" y2="62.5" />
    <line x1="80" y1="22.5" x2="80" y2="62.5" />
  </svg>
);

const WireframePyramid = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className={className}>
    <polygon points="50,10 90,70 50,90 10,70" />
    <line x1="50" y1="10" x2="50" y2="90" />
    <line x1="10" y1="70" x2="90" y2="70" />
    <line x1="30" y1="40" x2="70" y2="40" />
    <line x1="20" y1="55" x2="80" y2="55" />
    <line x1="40" y1="25" x2="60" y2="25" />
    <line x1="40" y1="25" x2="50" y2="35" />
    <line x1="60" y1="25" x2="50" y2="35" />
    <line x1="30" y1="40" x2="50" y2="60" />
    <line x1="70" y1="40" x2="50" y2="60" />
  </svg>
);

const WireframeTorus = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className={className}>
    <ellipse cx="50" cy="50" rx="45" ry="25" />
    <ellipse cx="50" cy="50" rx="15" ry="8" />
    <path d="M 5 50 C 5 20, 35 25, 50 25 C 65 25, 95 20, 95 50 C 95 80, 65 75, 50 75 C 35 75, 5 80, 5 50 Z" />
    <ellipse cx="50" cy="50" rx="30" ry="16" />
    <path d="M 20 50 Q 50 30 80 50" />
    <path d="M 20 50 Q 50 70 80 50" />
    <line x1="50" y1="25" x2="50" y2="42" />
    <line x1="50" y1="58" x2="50" y2="75" />
    <line x1="25" y1="35" x2="35" y2="45" />
    <line x1="75" y1="35" x2="65" y2="45" />
    <line x1="25" y1="65" x2="35" y2="55" />
    <line x1="75" y1="65" x2="65" y2="55" />
  </svg>
);

// --- Main Component ---
// This component renders the collection of wireframe shapes and animates them.
// It is used as a decorative background element.
export const WireframeShapes = () => {
  return (
    // Container for all shapes. It's absolute positioned, ignores pointer events, and has low opacity.
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25 dark:opacity-15 blur-[0.5px]">
      
      {/* Each shape is wrapped in a motion.div to apply continuous floating animations */}
      {/* The animations use keyframes (arrays) to move up and down (y) and rotate slightly */}
      
      {/* Sphere - Top Left */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[5%] w-48 h-48 text-zinc-400 dark:text-zinc-500"
      >
        <WireframeSphere className="w-full h-full" />
      </motion.div>

      {/* Torus - Top Right */}
      <motion.div
        animate={{
          y: [0, 30, 0],
          rotate: [0, -15, 0],
        }}
        // Different durations and delays make the animations feel more organic and less synchronized
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[15%] right-[5%] w-64 h-64 text-zinc-400 dark:text-zinc-500"
      >
        <WireframeTorus className="w-full h-full" />
      </motion.div>

      {/* Cube - Bottom Left */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          rotate: [0, 20, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[10%] left-[5%] w-40 h-40 text-zinc-400 dark:text-zinc-500"
      >
        <WireframeCube className="w-full h-full" />
      </motion.div>

      {/* Pyramid - Middle Right */}
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-[60%] right-[2%] w-48 h-48 text-zinc-400 dark:text-zinc-500"
      >
        <WireframePyramid className="w-full h-full" />
      </motion.div>

      {/* Cylinder - Bottom Right */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute bottom-[5%] right-[5%] w-56 h-56 text-zinc-400 dark:text-zinc-500"
      >
        <WireframeCylinder className="w-full h-full" />
      </motion.div>
    </div>
  );
};
