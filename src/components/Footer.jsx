import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  BookOpen,
  Bell,
  Home
} from 'lucide-react';
import { Link } from 'react-router-dom';
import logoUrl from '../assets/logo.png';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 mt-auto relative overflow-hidden border-t border-slate-800/60">
      {/* Decorative Subtle Radial Glows */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mb-12">
          {/* Column 1: Brand & Portal Status */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 group">
              <div className="bg-white p-2 rounded-2xl shadow-md shadow-indigo-950/40 ring-1 ring-slate-700/50 group-hover:scale-105 transition-transform duration-300">
                <img src={logoUrl} alt="University of Okara Logo" className="w-9 h-9 object-contain" />
              </div>
              <div>
                <h3 className="font-heading text-white text-base font-bold tracking-tight">
                  University of Okara
                </h3>
                <p className="text-[11px] text-indigo-400 font-semibold uppercase tracking-wider">
                  Timetable & Academic Portal
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Providing modern, automated timetable management and scheduling for students, faculty, and academic departments at the University of Okara.
            </p>

            {/* Live System Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-300 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Portal Status: <strong className="text-emerald-400 font-semibold">Active</strong></span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Sparkles size={14} className="text-indigo-400" />
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { to: '/', label: 'Home Page', icon: Home },
                { to: '/timetable', label: 'View Timetables', icon: BookOpen },
                { to: '/notifications', label: 'Latest Notifications', icon: Bell },
                { to: '/admin/login', label: 'Admin Panel Access', icon: ShieldCheck },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    <ChevronRight size={12} className="text-indigo-500 group-hover:translate-x-1 transition-transform duration-200" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div>
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <MapPin size={14} className="text-indigo-400" />
              Contact Campus
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 text-indigo-400 shrink-0" />
                <a
                  href="https://maps.google.com/?q=University+of+Okara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-200 transition-colors leading-relaxed"
                >
                  2 KM Multan Road, Renala Khurd Bypass, Okara, Punjab, Pakistan
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-indigo-400 shrink-0" />
                <a href="tel:0442636060" className="hover:text-slate-200 transition-colors font-medium">
                  044-2636060
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-indigo-400 shrink-0" />
                <a href="mailto:info@uo.edu.pk" className="hover:text-slate-200 transition-colors">
                  info@uo.edu.pk
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-slate-400 pt-1">
                <Clock size={15} className="text-indigo-400 shrink-0" />
                <span>Mon - Fri: 8:00 AM - 4:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-slate-400 text-center sm:text-left">
            <p>© {new Date().getFullYear()} University of Okara. All rights reserved.</p>
            <span className="hidden sm:inline text-slate-700">•</span>
            <p className="text-slate-500">Timetable Management System</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all duration-200 shadow-sm"
            >
              <ShieldCheck size={14} className="text-indigo-400" />
              <span>Admin Panel</span>
            </Link>

            <button
              onClick={scrollToTop}
              title="Back to Top"
              className="p-2 rounded-lg bg-slate-900 hover:bg-indigo-600 text-slate-400 hover:text-white border border-slate-800 hover:border-indigo-500 transition-all duration-200 shadow-sm group"
            >
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
