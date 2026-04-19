import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaInstagram, FaFacebook } from 'react-icons/fa'
import { HiOutlineLocationMarker, HiOutlineMail } from 'react-icons/hi'

const SOCIAL = [
  {
    icon: FaInstagram,
    label: 'Instagram',
    handle: '@__nabilll___',
    href: 'https://www.instagram.com/__nabilll___?igsh=MTcxNWw0cjVreDU4ZQ==',
  },
  {
    icon: FaFacebook,
    label: 'Facebook',
    handle: 'Naimul Hassan Nabil',
    href: 'https://www.facebook.com/share/1ENZifQa6c/?mibextid=wwXIfr',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Wire to EmailJS or a backend endpoint for actual email delivery
    // For now, simulates a successful submission
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setStatus(null), 5000)
  }

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay },
  })

  return (
    <section id="contact" ref={ref} className="bg-cream py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <motion.p {...fadeUp()} className="text-xs tracking-[0.35em] uppercase text-gold font-sans mb-3">
          Get in Touch
        </motion.p>
        <motion.h2 {...fadeUp(0.1)} className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-16">
          Let&apos;s Work Together
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — info */}
          <motion.div {...fadeUp(0.15)} className="flex flex-col gap-10">
            <p className="text-charcoal/70 font-sans font-light text-base leading-relaxed">
              Available for editorial shoots, runway shows, commercial campaigns,
              and brand collaborations. Based in Dhaka — open to international projects.
            </p>

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <HiOutlineLocationMarker className="text-gold" size={20} />
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-charcoal/40 font-sans">Location</p>
                  <p className="text-charcoal text-sm font-sans mt-0.5">Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <HiOutlineMail className="text-gold" size={20} />
                <div>
                  <p className="text-[10px] tracking-widest uppercase text-charcoal/40 font-sans">Email</p>
                  {/* Replace with client's actual email */}
                  <a href="mailto:hello@nabilmodel.com" className="text-charcoal text-sm font-sans mt-0.5 hover:text-gold transition-colors">
                    hello@nabilmodel.com
                  </a>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] tracking-widest uppercase text-charcoal/40 font-sans mb-4">
                Follow
              </p>
              <div className="flex flex-col gap-4">
                {SOCIAL.map(({ icon: Icon, label, handle, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <Icon size={18} className="text-charcoal/40 group-hover:text-gold transition-colors" />
                    <div>
                      <p className="text-[10px] tracking-widest uppercase text-charcoal/40 font-sans">{label}</p>
                      <p className="text-charcoal text-sm font-sans group-hover:text-gold transition-colors">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form {...fadeUp(0.25)} onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] tracking-widest uppercase text-charcoal/40 font-sans">Your Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Full name"
                className="bg-transparent border-b border-charcoal/20 focus:border-gold outline-none py-2 text-sm font-sans text-charcoal placeholder-charcoal/25 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] tracking-widest uppercase text-charcoal/40 font-sans">Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="bg-transparent border-b border-charcoal/20 focus:border-gold outline-none py-2 text-sm font-sans text-charcoal placeholder-charcoal/25 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] tracking-widest uppercase text-charcoal/40 font-sans">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="bg-transparent border-b border-charcoal/20 focus:border-gold outline-none py-2 text-sm font-sans text-charcoal placeholder-charcoal/25 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="mt-4 self-start px-8 py-3 bg-charcoal text-cream text-xs font-sans font-semibold tracking-[0.2em] uppercase hover:bg-gold hover:text-dark transition-colors duration-300"
            >
              Send Message
            </button>

            {status === 'sent' && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-gold font-sans"
              >
                Message received — I&apos;ll be in touch soon.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
