import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

const INFO_CARDS = [
  { icon: <Mail size={20} />, label: 'Email', value: 'munyaradzi@gurure.dev', href: 'mailto:munyaradzi@gurure.dev' },
  { icon: <Phone size={20} />, label: 'Phone / WhatsApp', value: '+263 779 449 257', href: 'https://wa.me/263779449257' },
  { icon: <MapPin size={20} />, label: 'Location', value: 'Harare, Zimbabwe', href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        const msg = data.errors ? data.errors.map((e) => e.msg).join(' ') : data.error || 'Something went wrong.';
        throw new Error(msg);
      }

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message);
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const inputCls =
    'w-full bg-dark-700 border border-dark-500 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all';

  return (
    <section className="py-24 bg-dark-800" id="contact">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          variants={fade} transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent-light mb-3">
            <span className="w-6 h-0.5 bg-gradient-to-r from-accent to-violet rounded" />
            Contact
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-tight leading-tight mb-4 text-white">{"Let's Work Together"}</h2>
          <p className="text-[1.05rem] text-slate-400 max-w-[500px] mx-auto leading-relaxed">
            {"Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you promptly."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info cards */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-4"
            initial="hidden" whileInView="show" viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            {INFO_CARDS.map((card) => (
              <motion.div
                key={card.label}
                variants={fade}
                className="p-6 bg-dark-700 border border-dark-500 rounded-xl hover:border-accent/30 hover:-translate-y-0.5 transition-all text-center"
              >
                <div className="w-11 h-11 rounded-[10px] bg-accent/10 flex items-center justify-center text-accent-light mx-auto mb-3">
                  {card.icon}
                </div>
                <h4 className="text-[0.78rem] text-slate-500 font-medium uppercase tracking-wider mb-1">{card.label}</h4>
                {card.href ? (
                  <a href={card.href} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] font-semibold text-white no-underline hover:text-accent-light transition-colors">
                    {card.value}
                  </a>
                ) : (
                  <p className="text-[0.95rem] font-semibold text-white">{card.value}</p>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-dark-700 border border-dark-500 rounded-2xl p-8"
            initial="hidden" whileInView="show" viewport={{ once: true }}
            variants={fade} transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h3 className="text-lg font-bold text-white mb-6">Send a Message</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-slate-500 font-medium mb-1.5 uppercase tracking-wider">Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className={inputCls} />
              </div>
              <div>
                <label className="block text-xs text-slate-500 font-medium mb-1.5 uppercase tracking-wider">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@email.com" className={inputCls} />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs text-slate-500 font-medium mb-1.5 uppercase tracking-wider">Subject</label>
              <input type="text" name="subject" value={form.subject} onChange={handleChange} required placeholder="Project enquiry" className={inputCls} />
            </div>

            <div className="mb-6">
              <label className="block text-xs text-slate-500 font-medium mb-1.5 uppercase tracking-wider">Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell me about your project..." className={`${inputCls} resize-none`} />
            </div>

            {status === 'success' && (
              <div className="flex items-center gap-2 mb-4 text-green-400 text-sm font-medium">
                <CheckCircle size={16} /> Message sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 mb-4 text-red-400 text-sm font-medium">
                <AlertCircle size={16} /> {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-accent to-violet text-white rounded-xl font-semibold text-[0.95rem] hover:opacity-90 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {status === 'sending' ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <><Send size={18} /> Send Message</>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
