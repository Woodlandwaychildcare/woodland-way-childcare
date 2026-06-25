import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, FlaskConical, Recycle } from 'lucide-react';

const pillars = [
{ icon: ShieldCheck, label: "\xA0Non-Toxic Materials", desc: "Providing a safe and healthy environment is a priority. We make every effort to use non-toxic products and materials whenever possible." },
{ icon: Leaf, label: 'All-Natural Furnishings', desc: "Solid wood, organic textiles, avoiding plastic and synthetics when possible\xA0" },
{ icon: FlaskConical, label: "Avoiding Harsh Chemicals", desc: 'Plant-based cleaning products throughout the space' },
{ icon: Recycle, label: 'Sustainably Sourced', desc: 'Natural loose parts, beeswax crayons, plant-based paints' }];


export default function TrustBar() {
  return (
    <section className="bg-primary py-14 md:py-16 relative overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%"><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="white" /></pattern><rect width="100%" height="100%" fill="url(#dots)" /></svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
          
          

          
          <h2 className="font-display text-2xl md:text-3xl text-primary-foreground">
            A truly clean environment — from floor to ceiling.
          </h2>
          <p className="font-body text-base text-primary-foreground/60 mt-2 max-w-xl mx-auto">We believe children deserve spaces that minimize exposure to harmful chemicals, synthetic materials, and plastic. Whenever possible, we carefully select non-toxic, natural materials and products that support a healthier environment for children.

          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pillars.map((p, i) =>
          <motion.div
            key={p.label}
            className="bg-primary-foreground/5 rounded-2xl p-5 border border-primary-foreground/10 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}>
            
              <div className="bg-sage/20 rounded-xl w-10 h-10 flex items-center justify-center mx-auto mb-3">
                <p.icon className="w-5 h-5 text-sage" />
              </div>
              <h4 className="font-display text-sm text-primary-foreground mb-1 leading-snug">{p.label}</h4>
              <p className="font-body text-xs text-primary-foreground/55 leading-relaxed">{p.desc}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}