import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll } from 'motion/react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { business, navLinks } from '../data/businessData';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const { scrollYProgress } = useScroll();

  // Close the mobile menu after moving to another page or section
  useEffect(() => setOpen(false), [pathname, hash]);

  const isActive = (to: string) => to === pathname + hash;

  const links = navLinks.map(({ label, to }) => (
    <Link key={to} to={to} className={`nav-link ${isActive(to) ? 'active' : ''}`}>
      {label}
    </Link>
  ));

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-amber/25 bg-charcoal/90 pt-[env(safe-area-inset-top)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-serif text-2xl font-bold tracking-widest text-glow">
          {business.name}
        </Link>

        <nav className="hidden gap-9 md:flex">{links}</nav>

        <button
          type="button"
          className="text-cream md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-6 border-t border-amber/20 py-6 md:hidden"
        >
          {links}
        </motion.nav>
      )}

      {/* Scroll progress line */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-glow"
      />
    </motion.header>
  );
}