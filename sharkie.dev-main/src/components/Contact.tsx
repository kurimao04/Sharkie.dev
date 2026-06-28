import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import React, { useState } from "react";

export const Contact = () => {
  // State to hold the values typed into the form fields
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  // State to track the submission process: idle (ready), sending (loading), success (done)
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  // Function called when the user submits the form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent the default browser page reload
    setStatus("sending"); // Update UI to show loading state
    
    // Construct a mailto link using the form data
    // encodeURIComponent ensures special characters (like spaces or newlines) are formatted correctly for a URL
    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoLink = `mailto:llantoira2004@gmail.com?subject=${subject}&body=${body}`;
    
    // Simulate a 1-second delay so the user sees the "Sending..." animation
    // This provides better visual feedback than an instant transition
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Open the user's default email client (like Outlook, Apple Mail, or Gmail) pre-filled with the data
    window.location.href = mailtoLink;
    
    // Update UI to show success state
    setStatus("success");
    // Clear the form fields
    setFormData({ name: "", email: "", message: "" });
    
    // Reset the button back to its normal "idle" state after 5 seconds
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    // The main contact section. Notice the large rounded corners at the top (rounded-t-[3rem])
    <section id="contact" className="px-6 md:px-12 py-32 bg-black text-white rounded-t-[3rem] md:rounded-t-[5rem] border-t border-white/10 overflow-hidden relative transition-colors duration-300">
      
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://ais-dev-6equzt6yaax3zfkgpi23ls-246517632851.asia-southeast1.run.app/input_file_1.png" 
          alt="" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          // If the image fails to load, hide it so it doesn't show a broken image icon
          onError={(e) => e.currentTarget.style.display = 'none'}
        />
        {/* Gradient overlay to make the text on top of the image readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/90" />
      </div>

      {/* Background ambient glow effect (radial gradient) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/20 via-accent/5 to-transparent pointer-events-none z-0"></div>

      {/* Main Content Container with fade-up animation */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl mx-auto relative z-10"
      >
        {/* Heading Section */}
        <div className="mb-16 text-center">
          <span className="text-sm uppercase tracking-widest mb-4 block text-gray-400">Get in touch</span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-8 text-white">
            Let's create something <span className="italic font-serif text-accent">extraordinary</span> together.
          </h2>
          {/* Clickable email link */}
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:llantoira2004@gmail.com" 
            className="inline-block text-xl md:text-3xl font-medium underline underline-offset-8 text-white hover:text-accent transition-colors"
          >
            llantoira2004@gmail.com
          </motion.a>
        </div>

        {/* "Available for Freelance" Badge */}
        <div className="flex items-center justify-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
            <span className="text-sm md:text-base font-medium text-white tracking-tight">Available for Freelance</span>
          </div>
        </div>

        {/* Contact Form Container (Glassmorphism effect) */}
        <div className="text-left bg-black/40 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-300">
          <h2 className="text-2xl font-bold text-white mb-8 tracking-tight">Send a Message</h2>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Grid layout for Name and Email fields (side-by-side on desktop) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-200 block">Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-[inset_0_2px_6px_rgba(0,0,0,0.4)]"
                />
              </div>
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-200 block">Email</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-[inset_0_2px_6px_rgba(0,0,0,0.4)]"
                />
              </div>
            </div>
            
            {/* Message Textarea */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-200 block">Message</label>
              <textarea 
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project..." 
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-[inset_0_2px_6px_rgba(0,0,0,0.4)] resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <motion.button 
              type="submit"
              // Disable the button while sending or after success
              disabled={status !== "idle"}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.98, y: 1 }}
              className="w-full py-4 rounded-xl font-semibold text-[#111] flex items-center justify-center gap-2 bg-gradient-to-r from-gray-100 via-gray-300 to-white shadow-[0_8px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.8)] hover:shadow-[0_12px_25px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all border border-black/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {/* Conditionally render button content based on the 'status' state */}
              {status === "idle" && (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
              {status === "sending" && (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              )}
              {status === "success" && (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Message Sent!
                </>
              )}
            </motion.button>
          </form>
          
          {/* Success Message popup below the button */}
          <AnimatePresence>
            {status === "success" && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-center text-green-400 text-sm font-medium"
              >
                Thanks for reaching out! I'll get back to you soon.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Footer Section */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 max-w-4xl mx-auto relative z-10"
      >
        <p>© 2026 sharkie.dev. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="https://www.facebook.com/profile.php?id=61583809760711" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Facebook</a>
          <a href="https://github.com/kurimao02" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
        </div>
      </motion.footer>
    </section>
  );
};
