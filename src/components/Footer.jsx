import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-pad grid gap-8 py-10 md:grid-cols-4">
        <div>
          <Link to="/" className="text-2xl font-black">
            Home<span className="text-brand-600">Hub</span>
          </Link>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Find, compare, and book visits for verified properties across top Indian cities.</p>
        </div>
        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Link to="/properties">Properties</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Support</h3>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">hello@homehub.com<br />+91 90000 44444</p>
        </div>
        <div>
          <h3 className="font-bold">Social</h3>
          <div className="mt-3 flex gap-3 text-xl text-brand-600">
            <FaInstagram />
            <FaTwitter />
            <FaFacebook />
            <FaLinkedin />
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-800">© 2026 HomeHub. All rights reserved.</div>
    </footer>
  );
}
