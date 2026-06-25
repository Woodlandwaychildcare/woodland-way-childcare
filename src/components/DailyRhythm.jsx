import { motion } from 'framer-motion';
import { Sun, TreePine, Apple, Moon, Palette } from 'lucide-react';

const FOREST_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/46ae70035_generated_f29b0299.png";
const NOOK_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/5b9b6298d_generated_de2026c2.png";
const OUTDOOR_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/5f23fe997_generated_d5080522.png";
const CREATIVE_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/a1eedcf29_generated_ee3926d9.png";

const rhythm = [
{
  time: '8:30 AM',
  title: 'Morning Gathering',
  skill: 'Building community through songs, stories, and nature observations',
  icon: Sun,
  image: "https://media.base44.com/images/public/6a1def772367585a63071aaa/0409dd184_generated_image.png"
},
{
  time: '9:30 AM',
  title: 'Outdoor Play',
  skill: 'Developing gross motor skills, risk assessment, and ecological awareness',
  icon: TreePine,
  image: FOREST_IMG
},
{
  time: '11:30 AM',
  title: 'Creative Exploration',
  skill: 'Developing fine motor skills through loose parts play and quiet exploration',
  icon: Palette,
  image: CREATIVE_IMG
},
{
  time: '12:30 PM',
  title: 'Nourishing Lunch',
  skill: "Practicing independence through self-serving, table setting, and mindful eating while enjoying food they bring from home \xA0\xA0",
  icon: Apple,
  image: OUTDOOR_IMG
},
{
  time: '1:30 PM',
  title: 'Nap Time',
  skill: 'Rest and restoration through peaceful, unhurried quiet time',
  icon: Moon,
  image: NOOK_IMG
}];


export default function DailyRhythm() {
  return (
    <section id="daily-rhythm" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
          
          <p className="font-body text-sm uppercase tracking-widest text-sage mb-3">A Day With Us</p>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">The Daily Rhythm</h2>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
            Each day follows a gentle, predictable rhythm that honors children's natural energy and curiosity.
          </p>
        </motion.div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-5 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
          {rhythm.map((item, i) =>
          <motion.div
            key={item.title}
            className="min-w-[280px] md:min-w-0 snap-center bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-500 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}>
            
              <div className="relative h-48 overflow-hidden">
                <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-105" />
              
                <div className="absolute top-3 left-3">
                  <span className="bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium px-3 py-1 rounded-full hidden">
                    {item.time}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <item.icon className="w-5 h-5 text-terracotta" />
                  <h3 className="font-display text-lg text-foreground">{item.title}</h3>
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.skill}</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}