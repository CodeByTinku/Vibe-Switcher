import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Send, Star, Zap } from 'lucide-react';

const DemoSection = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      
      {/* Typography & Colors */}
      <Card title="Typography & Colors">
        <div className="space-y-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Heading 1</h1>
            <h2 className="text-2xl font-semibold mb-2">Heading 2</h2>
            <p className="opacity-80">This is a paragraph demonstrating the current font body text. It transitions smoothly when the mood changes.</p>
          </div>
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-[var(--color-bg)] text-xs font-bold">Pri</div>
            <div className="w-16 h-16 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-white text-xs font-bold">Sec</div>
            <div className="w-16 h-16 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-black text-xs font-bold">Acc</div>
          </div>
        </div>
      </Card>

      {/* Buttons & Interactions */}
      <Card title="Interactive Elements">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
          </div>
          
          <div className="flex gap-4 p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-secondary)] items-center">
            <input 
              type="text" 
              placeholder="Type something..." 
              className="w-full bg-transparent outline-none border-b-2 border-[var(--color-secondary)] focus:border-[var(--color-primary)] py-2 transition-colors"
            />
            <Send className="text-[var(--color-primary)] cursor-pointer" />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={20} className={i <= 4 ? "fill-[var(--color-accent)] text-[var(--color-accent)]" : "text-[var(--color-secondary)]"} />
              ))}
            </div>
            <span className="text-sm font-bold">4.0 Rating</span>
          </div>
        </div>
      </Card>

      {/* Cards & Stats */}
      <Card title="Glass Card Effect">
        <div className="relative overflow-hidden p-6 rounded-[var(--radius-primary)] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] text-white shadow-lg">
           <Zap className="absolute top-4 right-4 w-12 h-12 opacity-20 rotate-12" />
           <h3 className="text-2xl font-bold mb-2">Super Charged</h3>
           <p className="mb-4 opacity-90">Unlock the full potential of your current vibe.</p>
           <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm shadow hover:scale-105 transition-transform">
             Get Started
           </button>
        </div>
      </Card>

      {/* Animation Demo */}
      <Card title="Animation Demo">
        <div className="h-full flex flex-col justify-center items-center gap-4">
           <motion.div
             animate={{ rotate: 360 }}
             transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
             className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full"
           />
           <motion.button 
             whileHover={{ scale: 1.1 }}
             whileTap={{ scale: 0.9 }}
             className="flex items-center gap-2 text-[var(--color-secondary)] hover:text-[var(--color-primary)]"
           >
             <Heart className="fill-current" /> Like this Vibe?
           </motion.button>
        </div>
      </Card>

    </div>
  );
};

const Card = ({ title, children }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-6 rounded-[var(--radius-primary)] bg-[rgba(255,255,255,0.05)] border border-[var(--color-secondary)]/20 shadow-xl backdrop-blur-sm"
   style={{
     borderColor: 'color-mix(in srgb, var(--color-text) 10%, transparent)'
   }}
  >
    <h3 className="text-xl font-bold mb-4 border-b border-[var(--color-secondary)]/20 pb-2">{title}</h3>
    {children}
  </motion.div>
);

const Button = ({ children, variant = "primary" }) => {
  const baseStyles = "px-6 py-2 rounded-[var(--radius-primary)] font-medium transition-all duration-300 shadow-md";
  const variants = {
    primary: "bg-[var(--color-primary)] text-white hover:brightness-110",
    secondary: "bg-[var(--color-secondary)] text-white hover:brightness-110",
    outline: "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
  };

  return (
    <motion.button 
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </motion.button>
  );
};

export default DemoSection;
