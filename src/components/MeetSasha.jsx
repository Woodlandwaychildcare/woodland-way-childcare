import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FOREST_IMG = "https://media.base44.com/images/public/6a1def772367585a63071aaa/46ae70035_generated_f29b0299.png";

export default function MeetSasha() {
  return (
    <section id="meet-sasha" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            className="relative order-2 md:order-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
            
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img src="https://media.base44.com/images/public/6a1def772367585a63071aaa/41f5e046e_IMG_4794.jpeg" alt="Nature-based childcare environment" className="w-full h-80 md:h-[500px] object-cover" />
            </div>
            

            
          </motion.div>

          <motion.div
            className="order-1 md:order-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}>
            
            <p className="font-body text-sm uppercase tracking-widest text-sage mb-3">The Face Behind the Program</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">Hi, I'm Sasha</h2>

            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                I'm a mom of two young children, a licensed school counselor, and the owner of this nature-based family child care program.
              </p>
              <p>
                For the past five years, I have worked in a preschool setting supporting children's social, emotional, and educational development. While I loved my work, I dreamed of creating a slower, more intentional environment where children could spend their days exploring, creating, and learning through meaningful experiences in nature.
              </p>
              <p>
                That dream inspired me to open my own nature-based in-home childcare program. Here, I believe childhood should be filled with mud puddles, fresh air, imagination, and hands-on discovery. I am passionate about providing children with opportunities to build, create, play, explore, and develop strong relationships in a nurturing environment where technology takes a back seat to real-world experiences.
              </p>
              <p>
                When I'm not caring for children, you can usually find me outside with my family, woodworking, cooking, or enjoying all that nature has to offer.
              </p>
            </div>

            <div className="mt-8 bg-card border border-border rounded-2xl p-5 flex items-start gap-4">
              <div className="bg-terracotta/10 rounded-xl p-2.5 shrink-0">
                <Heart className="w-4 h-4 text-terracotta" />
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed italic">
                "Thank you for considering my program. I look forward to creating a warm, welcoming community where children can learn, grow, and thrive."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}