import { motion, useScroll, useTransform } from "motion/react";
import { Github, Facebook, Mail } from "lucide-react";
import { useRef } from "react";

export const About = () => {
  // Create a reference to the main section container to track its position on screen
  const containerRef = useRef(null);
  
  // Track scroll progress specifically for this section
  // "start end" means start tracking when the top of the container hits the bottom of the viewport
  // "end start" means stop tracking when the bottom of the container hits the top of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map the scroll progress to horizontal movement (parallax effect)
  // As you scroll past, the left side moves left (-100px) and right side moves right (100px)
  const xLeft = useTransform(scrollYProgress, [0.3, 0.7], [0, -100]);
  const xRight = useTransform(scrollYProgress, [0.3, 0.7], [0, 100]);
  
  // Map the scroll progress to opacity (fade out as you scroll past)
  const opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [1, 1, 0]);

  return (
    // Attach the ref here so useScroll knows what element to track
    <section ref={containerRef} id="about" className="px-6 md:px-12 py-32 border-t border-white/5 overflow-hidden">
      {/* Grid layout: 1 column on mobile, 2 columns on desktop (lg:) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column: Heading */}
        <motion.h2 
          // Apply the scroll-linked transforms
          style={{ x: xLeft, opacity }}
          // Initial state before scrolling into view
          initial={{ opacity: 0, x: -50 }}
          // Animate to this state when scrolled into view
          whileInView={{ opacity: 1, x: 0 }}
          // Only animate once, and trigger slightly before it fully enters the viewport
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-light tracking-tight"
        >
          The Philosophy
        </motion.h2>

        {/* Right Column: Text and Social Links */}
        <motion.div 
          // Apply the scroll-linked transforms
          style={{ x: xRight, opacity }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          // Delay this animation slightly so the heading appears first
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="space-y-8"
        >
          <p className="text-xl md:text-2xl font-light leading-relaxed text-muted">
            I believe that great UI/UX is invisible. It's about removing the noise until only the essence remains. My work is a constant pursuit of simplicity, functionality, and emotional resonance.
          </p>
          <p className="text-lg font-light leading-relaxed text-muted/60">
            Based at the intersection of game development and UI/UX, I help brands and individuals tell their stories through thoughtful digital products. As a specialized developer, I've learned that the best solutions are often the simplest ones.
          </p>
          
          {/* Social Links Container */}
          <div className="pt-8 flex gap-6">
            {/* Each link has hover and tap animations */}
            <motion.a 
              whileHover={{ scale: 1.1, rotate: 5 }} // Grow and tilt on hover
              whileTap={{ scale: 0.9 }} // Shrink slightly when clicked
              href="https://github.com/kurimao02" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 rounded-full glass hover:bg-accent hover:text-white transition-all duration-300"
            >
              <Github size={20} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, rotate: -5 }} 
              whileTap={{ scale: 0.9 }} 
              href="https://www.facebook.com/profile.php?id=61583809760711" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-4 rounded-full glass hover:bg-accent hover:text-white transition-all duration-300"
            >
              <Facebook size={20} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, rotate: 5 }} 
              whileTap={{ scale: 0.9 }} 
              href="mailto:llantoira2004@gmail.com" 
              className="p-4 rounded-full glass hover:bg-accent hover:text-white transition-all duration-300"
            >
              <Mail size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
