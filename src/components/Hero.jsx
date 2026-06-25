import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';

const HERO_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/e5516724f_generated_06504a76.png";

export default function Hero() {
  const scrollToEnroll = () => {
    document.querySelector('#enroll')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background image with parallax feel */}
      <div className="absolute inset-0">
        <img src={HERO_IMG} alt="Sun-dappled outdoor classroom in a forest clearing" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-32 w-full">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}>
            
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-terracotta/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full">✦ Non-Toxic Ideals

              </span>
              <span className="inline-flex items-center gap-1.5 bg-sage/20 text-foreground text-xs font-medium px-3 py-1.5 rounded-full border border-sage/30">
                <Calendar className="w-3.5 h-3.5" />
                Opening September 2026
              </span>
              <span className="inline-flex items-center gap-1.5 bg-background/70 text-foreground text-xs font-medium px-3 py-1.5 rounded-full border border-border/50">
                <MapPin className="w-3.5 h-3.5" />
                Wilmington, MA
              </span>
            </div>
          </motion.div>

          <motion.h1
            className="font-display text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}>
            
            Where Childhood Takes Root.
          </motion.h1>

          <motion.p
            className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}>
            
            A small, nature-inspired home daycare serving up to six children ages 2–5 in a non-toxic, child-centered environment.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.4, 0, 0.2, 1] }}>
            
            <button onClick={scrollToEnroll} className="bg-terracotta text-white font-body font-medium px-8 py-3.5 rounded-full text-base hover:opacity-90 transition-opacity shadow-lg shadow-terracotta/20">
              Join Our Waitlist
            </button>
            <button onClick={() => document.querySelector('#philosophy')?.scrollIntoView({ behavior: 'smooth' })} className="border-2 border-foreground/20 text-foreground font-body font-medium px-8 py-3.5 rounded-full text-base hover:bg-foreground/5 transition-colors">
              Our Approach
            </button>
          </motion.div>
        </div>
      </div>

      {/* Organic bottom edge */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-12 md:h-20" preserveAspectRatio="none">
          <path d="M0,40 C360,80 720,0 1080,50 C1260,65 1380,40 1440,40 L1440,80 L0,80 Z" fill="hsl(40, 53%, 96%)" />
        </svg>
      </div>
    </section>);

}