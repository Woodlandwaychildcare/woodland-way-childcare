import { motion } from 'framer-motion';
import { PawPrint } from 'lucide-react';

const animals = [
  {
    name: 'Maggie & Ziggy',
    type: 'Cats',
    desc: "Maggie and Ziggy are our two family cats. They are gentle, calm, and very tolerant of little hands. Maggie can often be found being carried around by my daughter or snuggling up with my son at nap time. Both cats are used to a busy, loving home and enjoy being part of the children's daily routines in a peaceful, supervised way.",
    image: "https://media.base44.com/images/public/6a1def772367585a63071aaa/30146ff61_IMG_8827.jpg",
  },
  {
    name: 'Noodle',
    type: 'Guinea Pig',
    desc: 'Noodle is our newest family member and has quickly become a favorite in our home. He is well-loved by the children and gently observed and cared for with adult supervision. Noodle provides wonderful opportunities for children to learn about gentle handling, responsibility, and the needs of small animals.',
    image: "https://media.base44.com/images/public/6a1def772367585a63071aaa/9cce48425_IMG_3652.jpg",
  },
];

export default function MeetTheAnimals() {
  return (
    <section id="animals" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className="font-body text-sm uppercase tracking-widest text-sage mb-3">Our Home</p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">Meet the Animals</h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Animals are an important part of our home and daily learning environment, helping children develop kindness, empathy, responsibility, and respect for all living things.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {animals.map((a, i) => (
            <motion.div
              key={a.name}
              className="bg-card border border-border rounded-3xl p-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
            >
              {a.image ? (
                <div className="rounded-2xl overflow-hidden mb-5 h-48">
                  <img src={a.image} alt={a.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="rounded-2xl mb-5 h-48 bg-muted/60 border-2 border-dashed border-border flex items-center justify-center">
                  <p className="font-body text-sm text-muted-foreground">Photo coming soon</p>
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-terracotta/10 rounded-2xl p-3">
                  <PawPrint className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-foreground">{a.name}</h3>
                  <span className="font-body text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{a.type}</span>
                </div>
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="font-body text-sm text-muted-foreground text-center mt-8 italic max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Children are always guided and supervised in how to interact respectfully with our animals, ensuring safety for both children and pets.
        </motion.p>
      </div>
    </section>
  );
}