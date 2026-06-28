import React, { useState, useEffect } from "react";
import { motion, useTransform, useScroll } from "motion/react";

export const Hero = () => {
  // Get the scroll progress of the page (0 at top, 1 at bottom)
  const { scrollYProgress } = useScroll();
  
  // --- Typewriter Effect State ---
  // 'text' holds the current string being displayed
  const [text, setText] = useState("");
  // 'isDeleting' tracks whether we are currently typing or erasing
  const [isDeleting, setIsDeleting] = useState(false);
  // 'loopNum' keeps track of which word in the array we are currently on
  const [loopNum, setLoopNum] = useState(0);
  // 'typingSpeed' controls how fast the next character is typed or deleted
  const [typingSpeed, setTypingSpeed] = useState(250);

  // The words we want to cycle through in the typewriter effect
  const words = ["Ira", "Sharkie"];

  // This effect runs the typewriter logic. It sets a timer that calls handleType
  // after 'typingSpeed' milliseconds.
  useEffect(() => {
    let timer = setTimeout(() => {
      handleType();
    }, typingSpeed);
    // Cleanup the timer if the component unmounts or state changes before it fires
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  // Core logic for the typewriter effect
  const handleType = () => {
    // Determine which word we should be typing based on loopNum
    const i = loopNum % words.length;
    const fullText = words[i];

    // If deleting, remove the last character. If typing, add the next character.
    setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

    // Set the speed for the next character (deleting is faster than typing)
    setTypingSpeed(isDeleting ? 150 : 250);

    // Check if we've finished typing the current word
    if (!isDeleting && text === fullText) {
      // Pause for 2 seconds before starting to delete
      setTimeout(() => setIsDeleting(true), 2000); 
    } 
    // Check if we've finished deleting the current word
    else if (isDeleting && text === '') {
      setIsDeleting(false); // Switch back to typing mode
      setLoopNum(loopNum + 1); // Move to the next word in the array
      setTypingSpeed(800); // Pause briefly before starting to type the new word
    }
  };

  // --- Scroll Animations ---
  // These useTransform hooks map the scroll progress (0 to 1) to specific values.
  // For example, as scroll goes from 0 to 0.5, topLeftX goes from 0 to -500px.
  // This creates the effect of elements spreading outwards as you scroll down.
  const topLeftX = useTransform(scrollYProgress, [0, 0.5], [0, -500]);
  const topLeftY = useTransform(scrollYProgress, [0, 0.5], [0, -500]);
  const topRightX = useTransform(scrollYProgress, [0, 0.5], [0, 500]);
  const topRightY = useTransform(scrollYProgress, [0, 0.5], [0, -500]);
  const bottomLeftX = useTransform(scrollYProgress, [0, 0.5], [0, -500]);
  const bottomLeftY = useTransform(scrollYProgress, [0, 0.5], [0, 500]);
  const bottomRightX = useTransform(scrollYProgress, [0, 0.5], [0, 500]);
  const bottomRightY = useTransform(scrollYProgress, [0, 0.5], [0, 500]);
  
  // Fade out elements as you scroll down
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  // Scale up elements as you scroll down
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 2]);

  // Array of skills to display in the scrolling marquee
  const skills = [
    { name: "HTML", color: "#E34F26", icon: "https://cdn.simpleicons.org/html5/E34F26" },
    { name: "CSS", color: "#1572B6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
    { name: "JavaScript", color: "#F7DF1E", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
    { name: "TypeScript", color: "#3178C6", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
    { name: "React", color: "#61DAFB", icon: "https://cdn.simpleicons.org/react/61DAFB" },
    { name: "Tailwind CSS", color: "#06B6D4", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
    { name: "Framer Motion", color: "#0055FF", icon: "https://cdn.simpleicons.org/framer/0055FF" },
    { name: "Vite", color: "#646CFF", icon: "https://cdn.simpleicons.org/vite/646CFF" },
    { name: "Kotlin", color: "#7F52FF", icon: "https://cdn.simpleicons.org/kotlin/7F52FF" },
    { name: "Python", color: "#3776AB", icon: "https://cdn.simpleicons.org/python/3776AB" },
    { name: "Java", color: "#007396", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
    { name: "PHP", color: "#777BB4", icon: "https://cdn.simpleicons.org/php/777BB4" },
    { name: "C++", color: "#00599C", icon: "https://cdn.simpleicons.org/cplusplus/00599C" },
    { name: "C#", color: "#239120", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" },
    { name: "MySQL", color: "#4479A1", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
  ];

  const profileImageUrl = "https://res.cloudinary.com/dtpligy0c/image/upload/v1773633744/profile_foyk6j.png";

  return (
    <section id="home" className="min-h-screen flex flex-col justify-between pt-32 w-full overflow-hidden relative">
      {/* Decorative spreading elements in the background */}
      {/* These use the scroll transforms defined above to move outwards as you scroll */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div style={{ x: topLeftX, y: topLeftY, opacity }} className="absolute top-1/4 left-1/4 text-accent/20 text-8xl font-bold">{"{ }"}</motion.div>
        <motion.div style={{ x: topRightX, y: topRightY, opacity }} className="absolute top-1/4 right-1/4 text-accent/20 text-8xl font-bold">{"</>"}</motion.div>
        <motion.div style={{ x: bottomLeftX, y: bottomLeftY, opacity }} className="absolute bottom-1/4 left-1/4 text-accent/20 text-8xl font-bold">{"( )"}</motion.div>
        <motion.div style={{ x: bottomRightX, y: bottomRightY, opacity }} className="absolute bottom-1/4 right-1/4 text-accent/20 text-8xl font-bold">{"[ ]"}</motion.div>
      </div>

      <div className="px-6 md:px-12 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center relative z-10">
        {/* Main content container that fades out and moves up slightly on scroll */}
        <motion.div 
          style={{ 
            x: useTransform(scrollYProgress, [0, 0.5], [0, -100]),
            opacity: useTransform(scrollYProgress, [0, 0.4], [1, 0])
          }}
          className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-12 md:gap-16 items-center"
        >
        {/* Profile Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto lg:mx-0"
        >
          {/* The image container has a continuous floating animation (y: [0, -15, 0]) */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden card-shadow bg-white/5 p-2 border border-white/10 hover:border-accent/50 transition-colors"
          >
            <img 
              src={profileImageUrl} 
              alt="Ira" 
              className="w-full h-full object-cover rounded-full pointer-events-none"
            />
          </motion.div>
          {/* Small pulsing dot indicator on the bottom right of the image */}
          <motion.div 
            className="absolute bottom-2 right-2 md:bottom-6 md:right-6 w-12 h-12 bg-bg rounded-full card-shadow border border-white/10 flex items-center justify-center text-accent"
          >
            <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
          </motion.div>
        </motion.div>

        {/* Text Content Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          style={{ 
            x: useTransform(scrollYProgress, [0, 0.5], [0, 100]),
          }}
          className="text-center lg:text-left"
        >
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 text-fg">
            Hi — I'm <span className="text-accent">{text}</span>
            {/* Blinking cursor for the typewriter effect */}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-[3px] h-[1em] bg-accent ml-1 align-middle"
            />
          </h1>
          
          <p className="max-w-2xl mx-auto lg:mx-0 text-muted text-lg md:text-xl lg:text-2xl font-light leading-relaxed">
            I'm a <span className="text-fg font-normal">Game Developer, Web Developer & Avid Gamer</span> focused on creating immersive digital experiences. I build interactive games, modern websites, and delightful user interfaces.
          </p>
        </motion.div>
      </motion.div>
      </div>

      {/* Skills Marquee Section */}
      <div className="w-full py-8 md:py-12 mt-16 md:mt-24 border-y border-border/50 bg-black/[0.02] dark:bg-white/[0.02]">
        {/* The mask-image creates the fade out effect on the left and right edges */}
        <div className="relative w-full marquee-container [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="flex gap-4 md:gap-6 animate-marquee py-2"
          >
            {/* We duplicate the skills array [...skills, ...skills] so the marquee can loop seamlessly */}
            {[...skills, ...skills].map((skill, i) => (
              <motion.span 
                key={`${skill.name}-${i}`}
                whileHover={{ scale: 1.05 }}
                className="skill-tag cursor-pointer select-none !px-6 !py-3 !text-base md:!text-lg !gap-3 flex-shrink-0"
                style={{ '--brand-color': skill.color } as React.CSSProperties}
              >
                <img 
                  src={skill.icon} 
                  alt={`${skill.name} logo`} 
                  className="w-6 h-6 md:w-8 md:h-8 object-contain" 
                  referrerPolicy="no-referrer" 
                />
                <span>{skill.name}</span>
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
