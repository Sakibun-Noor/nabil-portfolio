import { FaInstagram, FaFacebook } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-cream/5 py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-serif text-lg tracking-widest text-gold">NHN</span>

        <p className="text-[11px] tracking-[0.2em] uppercase text-cream/25 font-sans text-center">
          © 2025 Naimul Hassan Nabil · All rights reserved
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://www.instagram.com/__nabilll___?igsh=MTcxNWw0cjVreDU4ZQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/30 hover:text-gold transition-colors"
          >
            <FaInstagram size={16} />
          </a>
          <a
            href="https://www.facebook.com/share/1ENZifQa6c/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream/30 hover:text-gold transition-colors"
          >
            <FaFacebook size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
