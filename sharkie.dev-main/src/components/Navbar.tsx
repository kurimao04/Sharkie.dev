import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";

// The Navbar receives 'theme' and 'toggleTheme' as props from App.tsx
export const Navbar = ({ theme, toggleTheme }: { theme: string, toggleTheme: () => void }) => {
  return (
    // fixed positioning keeps it at the top of the screen even when scrolling
    // backdrop-blur-sm creates the frosted glass effect
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-6 md:px-12 md:py-8 bg-bg/80 backdrop-blur-sm border-b border-border">
      
      {/* Logo Section */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }} // Start slightly above and invisible
        animate={{ opacity: 1, y: 0 }}   // Slide down and fade in
        className="text-lg md:text-xl font-semibold tracking-tight"
      >
        sharkie.dev
      </motion.div>

      {/* Center Tagline (Hidden on mobile devices using 'hidden md:flex') */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="hidden md:flex gap-8 text-sm font-medium text-muted/60"
      >
        <span>Full Stack Developer — Game Developer — UI/UX Designer</span>
      </motion.div>

      {/* Right side: Theme Toggle and Navigation Links */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-4 md:gap-6 items-center text-sm font-medium"
      >
        {/* Theme Toggle Button */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-accent/10 transition-colors text-muted hover:text-accent"
          aria-label="Toggle theme"
        >
          {/* Show Sun icon if dark mode, Moon icon if light mode */}
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        
        {/* Navigation Links - The href matches the IDs of the sections on the page */}
        <a href="#home" className="text-muted hover:text-fg transition-colors">Home</a>
        <a href="#work" className="text-muted hover:text-fg transition-colors">Work</a>
        <a href="#education" className="text-muted hover:text-fg transition-colors">Education</a>
        <a href="#contact" className="text-muted hover:text-fg transition-colors">Contact</a>
      </motion.div>
    </nav>
  );
};
