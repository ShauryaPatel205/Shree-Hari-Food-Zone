import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { business } from '../data/businessData';

const categories = [
  'Dosa',
  'Bhaji Pav',
  'Pulao',
  'Chinese',
  'Pizza',
  'Sandwich',
  'Burger',
  'Shakes',
  'Live Farsan',
];

const reveal = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' },
} as const;

export default function Home() {
  return (
    <>
      <section className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_center,#3a2416,#12100e_70%)] px-5 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="royal-frame max-w-2xl px-8 py-14"
        >
          <span className="eyebrow">{business.city}</span>
          <h1 className="mt-3 text-6xl md:text-8xl">
            Shree Hari
            <em className="block text-glow">Food Zone</em>
          </h1>
          <p className="mt-4 text-xl">{business.tagline}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/menu" className="btn-primary">
              View Menu
            </Link>
            <a href={business.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Location
            </a>
          </div>
        </motion.div>
      </section>

      <section className="section">
        <span className="eyebrow">From Our Kitchen</span>
        <h2 className="section-title">Our Categories</h2>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
          {categories.map((name) => (
            <motion.div key={name} {...reveal}>
              <Link to="/menu" className="royal-frame block px-4 py-10 text-center">
                <h3 className="text-2xl">{name}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section id="about" className="section text-center" {...reveal}>
        <h2 className="section-title">About Us</h2>
        <p className="mx-auto max-w-2xl">
          Dosa, Bhaji Pav, Pulao, Chinese, Pizza, Sandwiches, Shakes and Live Farsan, all at{' '}
          {business.name} in {business.city}.
        </p>
      </motion.section>

      <motion.section id="gallery" className="section text-center" {...reveal}>
        <h2 className="section-title">Food Gallery</h2>
        <p>Food photographs will appear here.</p>
      </motion.section>
    </>
  );
}