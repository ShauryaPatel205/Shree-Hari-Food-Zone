import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { business, developer, navLinks, qrCards } from '../data/businessData';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-amber/30 bg-night">
      <div className="section grid gap-12 text-center md:grid-cols-3 md:text-left">
        <div>
          <h2 className="text-3xl text-glow">{business.name}</h2>
          <p className="mt-3">{business.tagline}</p>
          <nav className="mt-6 flex flex-wrap justify-center gap-5 md:justify-start">
            {navLinks.map(({ label, to }) => (
              <Link key={to} to={to} className="nav-link">
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="text-2xl">Contact Us</h3>
          {business.phones.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="mt-3 flex items-center justify-center gap-3 hover:text-glow md:justify-start"
            >
              <Phone size={18} className="text-amber" />
              {label}
            </a>
          ))}
          <a
            href={business.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-start justify-center gap-3 hover:text-glow md:justify-start"
          >
            <MapPin size={18} className="mt-1.5 shrink-0 text-amber" />
            {business.address}
          </a>
        </div>

        <div className="flex justify-center gap-5 md:justify-end">
          {qrCards.map(({ label, image, href }, index) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="w-36 self-start rounded border-2 border-amber bg-white p-2 text-center"
            >
              <img
                src={`${import.meta.env.BASE_URL}${image}`}
                alt={`${label} QR code`}
                className="h-40 w-full object-contain"
              />
              <span className="block text-sm font-medium text-charcoal">{label}</span>
            </motion.a>
          ))}
        </div>
      </div>

      <div className="border-t border-amber/20 px-5 py-6 text-center">
        <a
          href={developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2"
        >
          Website Designed &amp; Developed by {developer.name}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </footer>
  );
}