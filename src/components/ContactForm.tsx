import { useState } from 'react';
import { isEmailValid, isNotEmpty, isPhoneValid } from '../utils/validators';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!isNotEmpty(form.name)) next.name = 'Enter your name.';
    if (!isEmailValid(form.email)) next.email = 'Enter a valid email.';
    if (!isPhoneValid(form.phone)) next.phone = 'Enter a valid phone number.';
    if (!isNotEmpty(form.message)) next.message = 'Tell us your inquiry.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="mt-16 grid gap-10 lg:grid-cols-[0.88fr_0.72fr]">
      <div className="rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Contact</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Schedule a private walkthrough or request project details.</h2>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Name
              <input
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none focus:border-blue-500"
                placeholder="Your name"
              />
              {errors.name && <span className="text-xs text-rose-400">{errors.name}</span>}
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none focus:border-blue-500"
                placeholder="Email address"
              />
              {errors.email && <span className="text-xs text-rose-400">{errors.email}</span>}
            </label>
          </div>
          <label className="space-y-2 text-sm text-slate-300">
            Phone
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none focus:border-blue-500"
              placeholder="Phone number"
            />
            {errors.phone && <span className="text-xs text-rose-400">{errors.phone}</span>}
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            Message
            <textarea
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              className="min-h-[150px] w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none focus:border-blue-500"
              placeholder="Tell us what property type interests you"
            />
            {errors.message && <span className="text-xs text-rose-400">{errors.message}</span>}
          </label>
          <button type="submit" className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
            Send inquiry
          </button>
          {submitted && <p className="text-sm text-emerald-300">Your message has been received. We will contact you shortly.</p>}
        </form>
      </div>
      <div className="rounded-[3rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_40px_90px_rgba(0,0,0,0.16)]">
        <p className="text-sm uppercase tracking-[0.32em] text-blue-300">Office</p>
        <h3 className="mt-4 text-2xl font-semibold text-white">Global sales & service center</h3>
        <div className="mt-6 space-y-5 text-sm leading-7 text-slate-300">
          <div>
            <p className="font-semibold text-white">Address</p>
            <p>Periyanaicken palayam,Coimbatore,India</p>
          </div>
          <div>
            <p className="font-semibold text-white">Phone</p>
            <p>+91 7904395270 </p>
          </div>
          <div>
            <p className="font-semibold text-white">Email</p>
            <p>sadhanav.1206@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
