import { motion } from "motion/react";
import { GraduationCap, BookOpen, Building, Library } from "lucide-react";

export const Education = () => {
  // Array of subjects to display as tags
  // Adding or removing items here will automatically update the UI
  const subjects = [
    "Data Structures & Algorithms",
    "Web Development",
    "Game Development",
    "Software Engineering",
    "Database Management",
    "UI/UX Design",
    "Networking",
    "Cybersecurity"
  ];

  return (
    // The main section container with an ID for navigation links to scroll to
    <section id="education" className="px-6 md:px-12 py-32 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with fade-up animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          // whileInView triggers the animation when the element scrolls into the viewport
          whileInView={{ opacity: 1, y: 0 }}
          // viewport={{ once: true }} means the animation only plays the first time you scroll to it
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light tracking-tight flex items-center gap-4">
            <Library className="text-accent w-10 h-10 md:w-14 md:h-14 stroke-[1.5]" /> Education
          </h2>
        </motion.div>

        {/* Main Education Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          // 'group' class allows child elements to react when this parent is hovered
          className="glass p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/30 transition-colors"
        >
          {/* Subtle background glow effect that gets brighter on hover (group-hover) */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors duration-500" />
          
          {/* Content Container - uses flex-col on mobile and flex-row on desktop (md:) */}
          <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-16">
            
            {/* Left Column: Course and School Info */}
            <div className="flex-1 space-y-6">
              {/* Course Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-accent mb-2">
                  <GraduationCap size={24} />
                  <span className="text-sm font-medium tracking-wider uppercase">Course / Program</span>
                </div>
                <h3 className="text-2xl md:text-4xl font-semibold text-fg">
                  Bachelor of Science in Information Technology
                </h3>
              </div>

              {/* School Info */}
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-3 text-muted mb-2">
                  <Building size={20} />
                  <span className="text-sm font-medium tracking-wider uppercase">School</span>
                </div>
                <p className="text-xl text-muted/80 font-light">
                  Holy Cross of Davao College
                </p>
              </div>
            </div>

            {/* Right Column: Subjects List */}
            {/* On desktop, this has a left border to separate it from the left column */}
            <div className="flex-1 space-y-6 md:border-l md:border-white/10 md:pl-16">
              <div className="flex items-center gap-3 text-accent mb-4">
                <BookOpen size={20} />
                <span className="text-sm font-medium tracking-wider uppercase">Relevant Subjects</span>
              </div>
              
              {/* Container for the subject tags */}
              <div className="flex flex-wrap gap-3">
                {/* Loop through the subjects array and render a tag for each one */}
                {subjects.map((subject, index) => (
                  <motion.span
                    key={subject}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    // Stagger the animation of each tag using its index
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-muted hover:bg-accent/10 hover:text-accent hover:border-accent/30 transition-colors cursor-default"
                  >
                    {subject}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};;
