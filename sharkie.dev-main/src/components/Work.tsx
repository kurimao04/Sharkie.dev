import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";

// Define the properties that each ProjectCard expects to receive
interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  details: string;
  techStack: string[];
  link: string;
  index: number;
}

// Individual Project Card Component
const ProjectCard: React.FC<ProjectCardProps> = ({ title, category, image, details, techStack, link, index }) => {
  // State to track if the card is flipped over (for mobile tap interaction)
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      // Fade up animation when the card scrolls into view
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      // Stagger the animation based on the card's index (0.1s, 0.2s, etc.)
      transition={{ delay: index * 0.1 }}
      // 'perspective' is required for the 3D flip effect to look realistic
      className="group cursor-pointer [perspective:1000px]"
      // Toggle flip state on click (mainly for mobile users who can't hover)
      onClick={() => setIsFlipped(!isFlipped)}
    >
      {/* 
        The 3D container. 
        - 'preserve-3d' allows child elements to exist in 3D space.
        - On desktop (lg:), hovering flips it 180 degrees.
        - On mobile, tapping it toggles the 'isFlipped' state to flip it.
      */}
      <div className={`relative aspect-video mb-6 [transform-style:preserve-3d] transition-transform duration-700 lg:group-hover:[transform:rotateY(180deg)] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        
        {/* --- Front Face of the Card --- */}
        {/* 'backface-visibility:hidden' hides this side when the card is flipped over */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl bg-white/5 [backface-visibility:hidden]">
          <img 
            src={image} 
            alt={title} 
            // Slight zoom effect on hover
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
          {/* Dark overlay to make text/icons more readable */}
          <div className="absolute inset-0 bg-black/20 transition-colors duration-500" />
          
          {/* Arrow icon in top right (appears on hover) */}
          <div className="absolute top-4 right-4 p-2.5 rounded-full glass opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight size={18} />
          </div>
          
          {/* Mobile hint: Tells mobile users they can tap to see details */}
          <div className="absolute bottom-4 right-4 lg:hidden px-3 py-1.5 rounded-full glass text-[10px] font-medium text-white tracking-wider uppercase">
            Tap to view
          </div>
        </div>

        {/* --- Back Face of the Card --- */}
        {/* 
          - 'backface-visibility:hidden' hides this side when looking at the front.
          - 'transform:rotateY(180deg)' starts this side flipped backwards, so it faces forward when the parent container flips.
        */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 [backface-visibility:hidden] [transform:rotateY(180deg)] p-5 md:p-6 flex flex-col justify-between">
          
          {/* Bleed-through background image: A faint, mirrored version of the project image for texture */}
          <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
            <img 
              src={image} 
              alt="" 
              className="object-cover w-full h-full scale-x-[-1]"
            />
          </div>

          {/* Project Details (Title, Description, Tech Stack) */}
          <div className="relative z-10 overflow-y-auto no-scrollbar">
            <h4 className="text-xl font-medium mb-2 text-zinc-900 dark:text-white">{title}</h4>
            <p className="text-zinc-600 dark:text-zinc-400 text-xs md:text-sm leading-relaxed mb-4">{details}</p>
            
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-500">Tech Stack</span>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech, i) => (
                  <span key={i} className="text-[10px] md:text-xs px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-black/5 dark:border-white/5 backdrop-blur-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          {/* Link to view the actual project */}
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            // Stop propagation prevents the click from bubbling up and flipping the card back over
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-colors mt-4 shrink-0 shadow-sm"
          >
            View Project <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
      
      {/* Text below the card (Category and Title) */}
      <div className="flex justify-between items-end">
        <div>
          <span className="text-xs uppercase tracking-widest text-muted mb-2 block">{category}</span>
          <h3 className="text-2xl font-light tracking-tight">{title}</h3>
        </div>
      </div>
    </motion.div>
  );
};

// Main Work Section Component
export const Work = () => {
  // Array of project data
  const projects = [
    { 
      title: "The Lost Soul", 
      category: "Game Development (not mobile supported)", 
      image: "https://res.cloudinary.com/dtpligy0c/image/upload/v1773633726/lostsoul_xhnxhr.jpg",
      details: "Trapped between realms, a wandering spirit seeks its physical vessel. Navigate the silence, unlock the forgotten, and reclaim what was lost.",
      techStack: ["TypeScript", "React", "HTML", "CSS", "Firebase", "Firestore", "Node.js", "Motion","Vite", "Lucide React"],
      link: "https://the-lost-soul.vercel.app"
    },
    { 
      title: "Bai Dagan (beta tester)", 
      category: "Game Development (not mobile supported)", 
      image: "https://res.cloudinary.com/dtpligy0c/image/upload/v1773730733/baidagan_geg8y4.jpg",
      details: "BAI DAGAN is a high-stakes, multiplayer survival horror game where players are thrust into a dark, procedurally generated maze.",
      techStack: ["TypeScript","React", "Node.js", "Express", "Pusher", "HTML", "Tailwind CSS", "Vite", "Motion", "Lucide React"],
      link: "https://baidagan-1.onrender.com"
    },
    { 
      title: "TaskEase", 
      category: "Full-stack Development", 
      image: "https://res.cloudinary.com/dtpligy0c/image/upload/v1777397729/678933396_977156461529793_3724702545922133891_n_yywbab.jpg",
      details: "TaskEase Web is a web application using Firebase and Google Authentication. It provides a dashboard, calendar view, task categorization, and real-time collaboration features. ",
      techStack: ["HTML5", "Tailwind CSS", "TypeScript", "React.js", "Zustand", "Firebase"],
      link: "https://taskease-six.vercel.app/"
    },
    { 
      title: "Street Sign Learner", 
      category: "Augmented Reality Web", 
      image: "https://res.cloudinary.com/dtpligy0c/image/upload/v1778579183/25119e81-cb43-460d-a48e-99e23e987fc7_jiyirn.jpg",
      details: "A mobile-optimized, AI-powered web application designed to instantly recognize and explain traffic and street signs using augmented reality (AR) UI patterns.",
      techStack: ["Lucide React", "TSX & Node.js", "Motion ", "Google Gen AI SDK", "Express.js", "TypeScript", "Vite", "React", "Tailwind CSS"],
      link: "https://streetsignscanner.onrender.com"
    },
  ];

  return (
    <section id="work" className="px-6 md:px-12 py-32 overflow-hidden">
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="flex justify-between items-end mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-light tracking-tight">Selected Work</h2>
        <span className="text-sm text-muted mb-2">01 — 04</span>
      </motion.div>
      
      {/* Grid of Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
        {projects.map((project, i) => (
          <ProjectCard 
            key={i} 
            title={project.title}
            category={project.category}
            image={project.image}
            details={project.details}
            techStack={project.techStack}
            link={project.link}
            index={i} 
          />
        ))}
      </div>
    </section>
  );
};
