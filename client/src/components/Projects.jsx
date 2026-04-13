import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const PROJECTS = [
  {
    title: 'Sekani School Management Software',
    type: 'Web app',
    image: '/project-image/sekani',
    liveUrl: 'https://sekani.co.zw/',
    description:
      'Sekani is a comprehensive school management system built to simplify and centralise the daily operations of Zimbabwean academic institutions. The platform handles student enrolment and records management, timetable scheduling, fee tracking, and progress reporting — all accessible through a clean, role-based admin portal. It was built with multi-role access in mind, allowing administrators, teachers, and support staff to each interact with the system according to their specific responsibilities. Sekani was designed from the ground up to be practical, lightweight, and well-suited to the operational realities of schools in Zimbabwe.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'REST API', 'JWT Auth', 'Role-based access', 'CI/CD'],
  },
  {
    title: 'Point of Sale System',
    type: 'Web / Desktop',
    image: null,
    liveUrl: null,
    description:
      "A full-featured Point of Sale system built for Zimbabwean retail businesses that need a fast, reliable, and affordable solution at the counter. The system manages product catalogues, real-time inventory tracking, sales processing, receipt generation, and end-of-day financial reporting. It was built with offline capability as a core requirement, ensuring that transactions can continue uninterrupted even when internet connectivity is unstable or unavailable — a critical feature for the local environment. Data syncs automatically once the connection is restored, keeping records accurate and up to date. Ecocash mobile money payment processing is integrated natively, making it easy for customers to pay the way they already do.",
    tech: ['JavaScript', 'Node.js', 'PostgreSQL', 'Ecocash', 'Electron', 'Offline-first', 'CI/CD'],
  },
];

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function Projects() {
  return (
    <section className="py-24 bg-dark-800" id="projects">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.div
          className="mb-14"
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          variants={fade} transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent-light mb-3">
            <span className="w-6 h-0.5 bg-gradient-to-r from-accent to-violet rounded" />
            Projects
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-tight leading-tight mb-4 text-white">{"Projects I've Built"}</h2>
          <p className="text-[1.05rem] text-slate-400 max-w-[600px] leading-relaxed">
            Real products shipped for real users — built from the ground up for Zimbabwean businesses and institutions.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col gap-8"
          initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              variants={fade}
              className="bg-dark-700 border border-dark-500 rounded-2xl overflow-hidden hover:border-accent/25 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.25)] transition-all group"
            >
              {project.image && (
                <div className="project-img-wrapper m-6 mb-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto max-h-[400px] object-cover object-top rounded-xl"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-8 pt-6">
                <span className="inline-flex px-3 py-1 bg-accent/10 border border-accent/20 rounded-md text-[0.72rem] font-semibold text-accent-light mb-4">
                  {project.type}
                </span>
                <h3 className="text-2xl font-extrabold tracking-tight mb-4 text-white group-hover:text-accent-light transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 leading-[1.8] text-[0.95rem] mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3.5 py-1.5 bg-violet/[0.07] border border-violet/20 rounded-lg text-[0.78rem] text-violet-light font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent/10 border border-accent/20 rounded-xl text-sm font-semibold text-accent-light hover:bg-accent/20 hover:border-accent/40 transition-all no-underline"
                  >
                    <ExternalLink size={16} /> Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Industry / Payment / Platform info cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14"
          initial="hidden" whileInView="show" viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {[
            { title: 'Payment Integration', items: ['Ecocash (Zimbabwe)'] },
            { title: 'Industry Experience', items: ['Education', 'Retail & POS', 'Fintech', 'Business software'] },
            { title: 'Platform Reach', items: ['Web', 'Desktop (Electron)', 'Progressive Web Apps'] },
          ].map((card) => (
            <motion.div
              key={card.title}
              variants={fade}
              className="p-6 bg-dark-700 border border-dark-500 rounded-xl hover:border-accent/30 hover:-translate-y-0.5 transition-all"
            >
              <h4 className="text-[0.82rem] font-semibold uppercase tracking-wider text-accent-light mb-4">{card.title}</h4>
              <div className="flex flex-wrap gap-2">
                {card.items.map((item) => (
                  <span key={item} className="px-3.5 py-1.5 bg-accent/[0.05] border border-dark-500 rounded-lg text-[0.82rem] text-slate-400 font-medium">
                    {item}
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
