import { motion } from 'motion/react';

// Sample items only. The full menu comes from menuData.ts later.
const paperDosa = [
  { name: 'Paper', price: 49 },
  { name: 'Baby Paper', price: 59 },
  { name: 'Garlic Paper', price: 59 },
  { name: 'Nylon Paper', price: 69 },
  { name: 'Schezwan Paper', price: 69 },
  { name: 'Paneer Paper', price: 69 },
];

export default function Menu() {
  return (
    <section className="section min-h-screen pt-36">
      <span className="eyebrow">Shree Hari Food Zone</span>
      <h1 className="section-title">Our Menu</h1>

      <h2 className="mb-6 text-center text-3xl text-glow">Paper Dosa</h2>

      <ul className="royal-frame mx-auto max-w-xl px-8 py-6">
        {paperDosa.map(({ name, price }, index) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex justify-between border-b border-dotted border-amber/25 py-3"
          >
            <span>{name}</span>
            <span className="font-serif text-2xl text-glow">₹ {price}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}