import { TreePine, Hand, Palette } from 'lucide-react';
import PhilosophyTile from './PhilosophyTile';
import { motion } from 'framer-motion';

const OUTDOOR_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/5f23fe997_generated_d5080522.png";
const PRACTICAL_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/450f0f0f0_generated_f3edda54.png";
const CREATIVE_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/a1eedcf29_generated_ee3926d9.png";

const tiles = [
  {
    title: 'Outdoor Exploration',
    description: 'Children spend significant time outdoors, discovering the natural world around them.',
    detail: 'Using natural loose parts, garden tools, and forest materials — all non-toxic and sustainably sourced.',
    image: OUTDOOR_IMG,
    icon: TreePine,
  },
  {
    title: 'Practical Life',
    description: 'Meaningful daily activities that build confidence, independence, and real-world skills.',
    detail: 'Child-sized wooden tools, ceramic dishware, and organic materials for cooking, cleaning, and self-care.',
    image: PRACTICAL_IMG,
    icon: Hand,
  },
  {
    title: 'Creative Sensory',
    description: 'Art and sensory experiences using natural pigments, textures, and open-ended materials.',
    detail: 'Beeswax crayons, plant-based paints, silk scarves, and natural clay — no synthetic materials.',
    image: CREATIVE_IMG,
    icon: Palette,
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className="font-body text-sm uppercase tracking-widest text-sage mb-3">Our Philosophy</p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">Nature as the Second Teacher</h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We view the environment as an extension of our teaching — using natural materials, loose parts, and thoughtfully designed spaces to inspire curiosity and learning.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiles.map((tile, i) => (
            <PhilosophyTile key={tile.title} {...tile} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}