import { Code2, Server, Globe, CreditCard, Shield, GitBranch } from 'lucide-react';
import { motion } from 'framer-motion';

const HIGHLIGHTS = [
  {
    icon: <Code2 size={18} />,
    title: 'Full-Stack Architecture',
    text: 'React with hooks & context, Node.js/Express REST APIs, PostgreSQL with optimised queries, JWT auth, role-based access control — end-to-end ownership from schema design to pixel-perfect UI.',
  },
  {
    icon: <Server size={18} />,
    title: 'DevOps & Infrastructure',
    text: 'Linux server administration, Nginx reverse proxy, GitHub Actions CI/CD, Docker containerisation, PM2 process management, SSL/TLS, automated zero-downtime deployments.',
  },
  {
    icon: <Shield size={18} />,
    title: 'Security-First Development',
    text: 'Helmet.js hardening, CORS policies, rate limiting, input validation & sanitisation, parameterised SQL queries, HTTPS enforcement, XSS/CSRF protection baked into every build.',
  },
  {
    icon: <CreditCard size={18} />,
    title: 'Ecocash Payment Integration',
    text: "Production integration of Zimbabwe's leading mobile money platform — webhook handling, transaction verification, idempotent payment flows, and real-time reconciliation.",
  },
  {
    icon: <Globe size={18} />,
    title: 'Cross-Platform Delivery',
    text: 'Responsive web apps, Electron desktop builds with offline-first architecture, progressive web apps — production-grade software on every platform.',
  },
  {
    icon: <GitBranch size={18} />,
    title: 'Engineering Practices',
    text: 'Git-flow branching, code review, modular component architecture, environment-based config, structured logging, database migrations, and comprehensive API documentation.',
  },
];

const ABOUT_PARAGRAPHS = [
  "I'm Munyaradzi Mike Gurure, a self-taught full-stack web developer based in Harare, Zimbabwe. I started coding in 2015, driven by a genuine curiosity for how software works and a desire to build tools that solve real problems for real people. By 2018, I had turned that passion into a professional career, and over the past seven-plus years I have designed, built, and shipped production-grade software across web, mobile, and desktop platforms — serving clients and users right here in Zimbabwe.",
  "My core stack is React, Node.js, and PostgreSQL. I work across the full web development lifecycle — from designing relational database schemas and architecting REST APIs, to building polished, responsive front-end interfaces and feature-rich admin dashboards. I take architecture seriously: before writing a single line of code I think carefully about how a system needs to scale, how data should flow, and how to keep the codebase clean and maintainable over time.",
  "Beyond development, I manage the full deployment pipeline for every product I build. I set up and maintain CI/CD pipelines using GitHub Actions, configure Nginx as a reverse proxy, manage SSL certificates, and use Docker and PM2 to keep services running reliably. I handle environment configuration, database migrations, and monitoring — ensuring code ships predictably from staging through to production without manual intervention.",
  "I have hands-on experience integrating Ecocash — Zimbabwe's leading mobile money platform — into production web applications, building idempotent payment flows with webhook verification and real-time transaction reconciliation. Whether the challenge is a school management platform, an enterprise Point of Sale system, or a custom business tool, I bring the same commitment to every project: clean code, solid architecture, and software that genuinely works for the people using it.",
];

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function About() {
  return (
    <section className="py-24 bg-dark-800" id="about">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.div
          className="mb-14"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fade}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent-light mb-3">
            <span className="w-6 h-0.5 bg-gradient-to-r from-accent to-violet rounded" />
            About
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-tight leading-tight mb-4 text-white">Who I Am</h2>
          <p className="text-[1.05rem] text-slate-400 max-w-[600px] leading-relaxed">
            A self-taught developer who turned a 2015 curiosity into seven-plus years of professional software delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true }}
            variants={fade} transition={{ duration: 0.5, delay: 0.1 }}
          >
            {ABOUT_PARAGRAPHS.map((p, i) => (
              <p key={i} className="text-slate-400 mb-5 leading-[1.8] text-[0.95rem]">{p}</p>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-col gap-4"
            initial="hidden" whileInView="show" viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={i}
                variants={fade}
                className="p-5 bg-dark-700 border border-dark-500 rounded-xl hover:border-accent/30 hover:-translate-y-0.5 transition-all group"
              >
                <h4 className="text-[0.95rem] font-bold mb-1.5 flex items-center gap-3 text-white">
                  <span className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent-light shrink-0 group-hover:bg-accent/20 transition-colors">
                    {h.icon}
                  </span>
                  {h.title}
                </h4>
                <p className="text-[0.82rem] text-slate-400 leading-relaxed ml-12">{h.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
