import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { WireframeShapes } from "./WireframeShapes";

export const Background = () => {
  // State to track the user's mouse position for the parallax effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Effect to listen for mouse movements and update the state
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to be between -0.5 and 0.5
      // This makes the center of the screen (0,0) for the parallax calculation
      setMousePosition({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    
    // Attach the event listener when the component mounts
    window.addEventListener("mousemove", handleMouseMove);
    
    // Clean up the event listener when the component unmounts
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    // The main container for the background. It's fixed to cover the entire viewport
    // z-[-1] ensures it stays behind all other content
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-bg transition-colors duration-300">
      
      {/* Animated container that moves based on mouse position (parallax effect) */}
      <motion.div 
        animate={{ 
          // Move the background slightly in the opposite direction of the mouse
          x: mousePosition.x * -20, 
          y: mousePosition.y * -20,
          // Scale it up slightly so the edges don't show when it moves
          scale: 1.05 
        }}
        transition={{ 
          // Use a spring animation for smooth, natural-feeling movement
          x: { type: "spring", stiffness: 50, damping: 30 },
          y: { type: "spring", stiffness: 50, damping: 30 }
        }}
        className="absolute inset-0 w-full h-full"
      >
        {/* The base background image */}
        <img 
          src="https://ais-dev-6equzt6yaax3zfkgpi23ls-246517632851.asia-southeast1.run.app/input_file_1.png" 
          alt="" 
          // Invert the colors in light mode, keep them normal in dark mode
          className="w-full h-full object-cover opacity-10 dark:opacity-30 invert dark:invert-0 transition-[filter,opacity] duration-300"
          referrerPolicy="no-referrer"
          // Hide the image if it fails to load
          onError={(e) => e.currentTarget.style.display = 'none'}
        />
        
        {/* Render the decorative wireframe shapes over the image */}
        {/* Placed before the overlay so they are naturally faded out in text areas */}
        <WireframeShapes />

        {/* Gradient overlay to ensure text placed on top of the background remains readable */}
        {/* The gradient changes based on light/dark mode */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/20 to-bg/90 dark:from-bg/40 dark:via-transparent dark:to-bg/80 transition-colors duration-300" />
      </motion.div>
    </div>
  );
};
