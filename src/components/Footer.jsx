import { Leaf, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-sage" />
              <span className="font-display text-xl">Woodland Way Childcare</span>
            </div>
            <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">
              A nature-inspired home daycare where childhood takes root. Opening September 2026 in Wilmington, Massachusetts.
            </p>
          </div>
          <div>
            <h4 className="font-display text-base mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <a href="mailto:hello@woodlandwaychildcare.com" className="flex items-center gap-2 text-sm font-body text-primary-foreground/70 hover:text-primary-foreground transition-colors">woodlandwaychildcare@gmail.com

              </a>
              <div className="flex items-center gap-2 text-sm font-body text-primary-foreground/70">
                <MapPin className="w-4 h-4" /> Wilmington, Massachusetts
              </div>
              <div className="flex items-center gap-2 text-sm font-body text-primary-foreground/70">
                <Phone className="w-4 h-4" /> Contact via waitlist form
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-display text-base mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Philosophy', 'A Day With Us', 'About'].map((label) =>
              <button
                key={label}
                onClick={() => document.querySelector(`#${label === 'A Day With Us' ? 'daily-rhythm' : label.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })}
                className="block text-sm font-body text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                
                  {label}
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-primary-foreground/50">
            © 2026 Woodland Way Childcare. All rights reserved.
          </p>
          <p className="font-body text-xs text-primary-foreground/50">
            Nurturing curiosity, one season at a time.
          </p>
        </div>
      </div>
    </footer>);

}