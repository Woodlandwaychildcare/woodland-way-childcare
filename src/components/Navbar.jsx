import { useState } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'A Day With Us', href: '#daily-rhythm' },
    { label: 'About', href: '#about' },

  ];

  const scrollTo = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-sage" />
          <span className="font-display text-lg text-foreground">Woodland Way</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button key={l.href} onClick={() => scrollTo(l.href)} className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </button>
          ))}
          <button onClick={() => scrollTo('#enroll')} className="bg-terracotta text-white font-body text-sm font-medium px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity">
            Join Waitlist
          </button>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-background border-t border-border/50 px-6 py-4 space-y-3">
          {links.map(l => (
            <button key={l.href} onClick={() => scrollTo(l.href)} className="block w-full text-left text-sm text-muted-foreground hover:text-foreground py-2">
              {l.label}
            </button>
          ))}
          <button onClick={() => scrollTo('#enroll')} className="w-full bg-terracotta text-white text-sm font-medium px-5 py-2.5 rounded-full">
            Join Waitlist
          </button>
        </div>
      )}
    </nav>
  );
}