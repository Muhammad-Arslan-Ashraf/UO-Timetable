import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bell, BookOpen, Home, Calendar } from 'lucide-react';
import { useTimetable } from '../context/TimetableContext';
import logoUrl from '../assets/logo.png';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { notifications } = useTimetable();

  const links = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/timetable', label: 'Timetable', icon: BookOpen },
    { to: '/notifications', label: 'Notifications', icon: Bell, badge: notifications.length },
  ];

  return (
    <header className="sticky top-0 z-50">
      <nav className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            
            {/* Logo & Brand */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="p-1 rounded-xl bg-slate-50 border border-slate-200/80 shadow-xs group-hover:scale-105 transition-transform duration-200">
                <img src={logoUrl} alt="University of Okara Logo" className="w-9 h-9 object-contain" />
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-2">
                  <h1 className="font-heading text-sm font-bold text-slate-900 tracking-tight">
                    University of Okara
                  </h1>
                </div>
                <span className="inline-block text-[10px] text-indigo-600 font-bold tracking-wider uppercase">
                  Timetable Portal
                </span>
              </div>
            </Link>

            {/* Desktop Center Links */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-100/70 p-1.5 rounded-xl border border-slate-200/60">
              {links.map(({ to, label, icon: Icon, badge }) => {
                const isActive = pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 relative ${
                      isActive
                        ? 'bg-white text-indigo-600 shadow-xs border border-slate-200/60'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-indigo-600' : 'text-slate-500'} />
                    <span>{label}</span>

                    {badge > 0 && (
                      <span className="relative flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white shadow-xs">
                        {badge > 9 ? '9+' : badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Action Items */}
            <div className="hidden md:flex items-center gap-3">
              {/* Academic Session Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] font-medium text-slate-600">
                <Calendar size={13} className="text-indigo-500" />
                <span>Academic Session 2026</span>
              </div>
            </div>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200/60"
              aria-label="Toggle Navigation Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <div className="md:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-4 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200">
            {links.map(({ to, label, icon: Icon, badge }) => {
              const isActive = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-indigo-600' : 'text-slate-500'} />
                  <span>{label}</span>
                  {badge > 0 && (
                    <span className="ml-auto bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
