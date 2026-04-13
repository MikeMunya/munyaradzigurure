import { ArrowDown, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-[120px] pb-20 relative overflow-hidden bg-dark-900" id="hero">
      <div className="glow-blue -top-[200px] -right-[200px]" />
      <div className="glow-violet -bottom-[100px] -left-[100px]" />

      <div className="max-w-[1140px] mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-xs font-medium text-accent-light mb-6">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse-dot" />
              Available for projects
            </div>

            <h1 className="text-[clamp(2.5rem,5vw,3.8rem)] font-black leading-[1.08] tracking-tight mb-2 text-white">
              Munyaradzi<br />
              <span className="gradient-text">Mike Gurure.</span>
            </h1>

            <p className="text-base text-slate-400 mb-5">
              Full-Stack Web Developer &nbsp;&middot;&nbsp; DevOps &nbsp;&middot;&nbsp; Harare, Zimbabwe
            </p>

            <p className="text-[0.95rem] text-slate-400 leading-relaxed mb-8 max-w-[520px] lg:text-left text-center">
              7+ years designing, building, and shipping production-grade web, mobile, and desktop software — from relational database schemas to polished React interfaces — serving businesses and institutions across Zimbabwe.
            </p>

            <div className="flex gap-10 mb-9 lg:justify-start justify-center">
              {[
                { value: '7+', label: 'Years experience' },
                { value: '2018', label: 'Turned professional' },
                { value: '2', label: 'Live products' },
              ].map((s) => (
                <div key={s.label} className="text-left">
                  <div className="text-3xl font-extrabold gradient-text leading-tight">{s.value}</div>
                  <div className="text-[0.7rem] text-slate-500 font-medium uppercase tracking-widest">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 flex-wrap lg:justify-start justify-center">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-accent to-violet text-white rounded-xl font-semibold text-[0.95rem] hover:opacity-90 hover:-translate-y-0.5 transition-all no-underline"
              >
                <Mail size={18} /> Get in Touch
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3 border border-dark-500 text-white rounded-xl font-semibold text-[0.95rem] hover:border-accent hover:text-accent-light hover:bg-accent/5 hover:-translate-y-0.5 transition-all no-underline"
              >
                <ArrowDown size={18} /> View Projects
              </a>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center items-center lg:order-last order-first"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="gradient-ring w-[320px] h-[320px] lg:w-[380px] lg:h-[380px]">
              <img
                src="/profile-image.jpg"
                alt="Munyaradzi Mike Gurure"
                className="w-full h-full rounded-full object-cover border-4 border-dark-900"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
