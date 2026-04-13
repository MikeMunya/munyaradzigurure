import { Layout, Server, Database, Rocket, Shield, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    title: 'Front-end',
    icon: <Layout size={22} />,
    skills: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 / CSS3', 'Responsive Design'],
  },
  {
    title: 'Back-end',
    icon: <Server size={22} />,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'WebSockets'],
  },
  {
    title: 'Database',
    icon: <Database size={22} />,
    skills: ['PostgreSQL', 'Schema Design', 'Query Optimisation', 'Migrations'],
  },
  {
    title: 'DevOps',
    icon: <Rocket size={22} />,
    skills: ['Docker', 'CI/CD', 'Nginx', 'PM2', 'Linux'],
  },
  {
    title: 'Security',
    icon: <Shield size={22} />,
    skills: ['Helmet.js', 'Rate Limiting', 'CORS', 'XSS/CSRF Prevention', 'HTTPS'],
  },
  {
    title: 'Tools & Workflow',
    icon: <Wrench size={22} />,
    skills: ['Git / GitHub', 'VS Code', 'Postman', 'Figma', 'npm'],
  },
];

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function Skills() {
  return (
    <section className="py-24 bg-dark-900" id="skills">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.div
          className="mb-14"
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          variants={fade} transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent-light mb-3">
            <span className="w-6 h-0.5 bg-gradient-to-r from-accent to-violet rounded" />
            Skills
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-tight leading-tight mb-4 text-white">Web Development Stack</h2>
          <p className="text-[1.05rem] text-slate-400 max-w-[600px] leading-relaxed">
            Full-stack skills honed over seven years of building real production software — from database layer to deployment pipeline.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          {SKILL_CATEGORIES.map((cat, i) => (
            <motion.div
              key={i}
              variants={fade}
              className="accent-top-bar p-6 bg-dark-700 border border-dark-500 rounded-xl hover:border-accent/30 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)] transition-all group"
            >
              <div className="w-11 h-11 rounded-[10px] bg-accent/10 flex items-center justify-center text-accent-light mb-4 group-hover:bg-accent/20 transition-colors">
                {cat.icon}
              </div>
              <h3 className="text-base font-bold mb-4 text-white">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-accent/[0.06] border border-accent/[0.12] rounded-md text-[0.75rem] text-slate-400 font-medium group-hover:bg-accent/10 group-hover:border-accent/20 group-hover:text-white/80 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
