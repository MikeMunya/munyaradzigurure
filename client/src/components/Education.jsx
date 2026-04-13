import { motion } from 'framer-motion';

const EDUCATION = [
  { title: 'MSc Information Systems Management', type: 'Masters degree', icon: '🎓' },
  { title: 'BSc Information Technology', type: 'Bachelors degree', icon: '🎓' },
  { title: 'Certified Ethical Hacker (CEH)', type: 'Professional certification', icon: '🔒' },
  { title: 'CCNA — Cisco Certified Network Associate', type: 'Professional certification', icon: '🌐' },
];

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function Education() {
  return (
    <section className="py-24 bg-dark-900" id="education">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.div
          className="mb-14"
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          variants={fade} transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent-light mb-3">
            <span className="w-6 h-0.5 bg-gradient-to-r from-accent to-violet rounded" />
            Education
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-tight leading-tight mb-4 text-white">Education & Certifications</h2>
          <p className="text-[1.05rem] text-slate-400 max-w-[600px] leading-relaxed">
            Formal qualifications that complement seven-plus years of hands-on development.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={i}
              variants={fade}
              className="flex items-start gap-4 p-6 bg-dark-700 border border-dark-500 rounded-xl hover:border-accent/30 hover:-translate-y-0.5 transition-all"
            >
              <div className="text-3xl leading-none shrink-0">{edu.icon}</div>
              <div>
                <h4 className="text-[0.95rem] font-bold text-white mb-1">{edu.title}</h4>
                <p className="text-[0.82rem] text-slate-500 font-medium">{edu.type}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
