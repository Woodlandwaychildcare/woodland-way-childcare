import { useState } from 'react';
import { motion } from 'framer-motion';

export default function PhilosophyTile({ title, description, detail, image, icon: Icon, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl cursor-pointer group"
      style={{ minHeight: 340 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}>
      
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      
      {/* Gradient overlay */}
      <div className={`absolute inset-0 transition-colors duration-500 ${hovered ? 'bg-primary/80' : 'bg-gradient-to-t from-primary/80 via-primary/30 to-transparent'}`} />

      <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
        <div className="flex items-center gap-2 mb-2">
          <Icon className="w-5 h-5 text-sage" />
          <h3 className="font-display text-xl md:text-2xl text-white">{title}</h3>
        </div>
        <p className="font-body text-sm text-white/80 leading-relaxed mb-2">{description}</p>
        






        
      </div>
    </motion.div>);

}