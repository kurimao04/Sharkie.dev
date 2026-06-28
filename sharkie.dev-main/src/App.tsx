import { useState, useEffect } from "react";
// Import animation tools from Framer Motion
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
// Import all the different sections of the website
import { Navbar } from "./components/Navbar";
import { Background } from "./components/Background";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { About } from "./components/About";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Loader } from "./components/Loader";

export default function App() {
  // State to keep track of the current theme (dark or light)
  const [theme, setTheme] = useState('dark');
  // State to control whether the initial loading screen is showing
  const [isLoading, setIsLoading] = useState(true);
  
  // Hook to track how far down the page the user has scrolled (from 0 to 1)
  const { scrollYProgress } = useScroll();
  
  // Add a spring physics effect to the scroll progress so the progress bar moves smoothly
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Effect that runs whenever the 'theme' state changes
  // It adds or removes the 'dark' class on the root HTML element to apply Tailwind's dark mode styles
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Function to switch between light and dark themes
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    // Main wrapper that transitions background colors smoothly when theme changes
    <div className="relative min-h-screen transition-colors duration-300">
      {/* AnimatePresence allows components to animate out before they are removed from the DOM */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          // Show the loader first. When it finishes its animation, it calls setIsLoading(false)
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          // Once loading is done, fade in the main content
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* This is the progress bar at the very top of the screen */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[60]"
              style={{ scaleX }} // Its width is controlled by the scroll progress
            />
            
            {/* The animated background grid */}
            <Background />
            
            {/* The top navigation bar */}
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            
            {/* The main content area containing all the sections */}
            <main className="relative z-10">
              <Hero />
              <Work />
              <About />
              <Education />
              <Contact />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
