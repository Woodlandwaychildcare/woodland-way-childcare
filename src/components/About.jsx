import { motion } from 'framer-motion';
import { Sprout, Users } from 'lucide-react';

const NOOK_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/5b9b6298d_generated_de2026c2.png";

const values = [
  { icon: Sprout, title: 'Nature-Rooted', desc: 'Every material, every experience connects children to the living world around them.' },
  { icon: Users, title: 'Small by Design', desc: 'With just six children, every child is truly seen, heard, and nurtured individually.' },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img src={NOOK_IMG} alt="A cozy nature-inspired reading nook" className="w-full h-80 md:h-[460px] object-cover" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-terracotta text-white font-display text-sm px-5 py-3 rounded-2xl shadow-lg">
              Est. 2026
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="font-body text-sm uppercase tracking-widest text-sage mb-3">About Us</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">A Place to Grow, Naturally</h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
              Woodland Way Childcare is born from a belief that the best classroom has no ceiling. Inspired by nature-based education philosophies, we create spaces where children develop social-emotional skills, creativity, problem-solving abilities, and a lifelong connection to the natural world.
            </p>

            <div className="space-y-5">
              {values.map((v, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="bg-sage/15 rounded-2xl p-3 shrink-0">
                    <v.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-display text-base text-foreground mb-0.5">{v.title}</h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}