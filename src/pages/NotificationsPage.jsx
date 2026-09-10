import { useState, useMemo, useEffect } from 'react';
import {
  Bell,
  Calendar,
  Search,
  Sparkles,
  Share2,
  Filter,
  Pin,
  Info
} from 'lucide-react';
import { useTimetable } from '../context/TimetableContext';
import toast from 'react-hot-toast';

const NotificationsPage = () => {
  const { notifications } = useTimetable();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Debounce search input for performance
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 200);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Categorize notification based on keywords
  const getCategory = (n) => {
    const text = (n.title + ' ' + (n.description || '')).toLowerCase();
    if (text.includes('exam') || text.includes('paper') || text.includes('date sheet') || text.includes('result')) {
      return { id: 'exams', label: 'Exams & Results', color: 'rose', bg: 'bg-rose-50 border-rose-200 text-rose-700', iconBg: 'bg-rose-500 text-white' };
    }
    if (text.includes('timetable') || text.includes('schedule') || text.includes('room') || text.includes('class') || text.includes('timing')) {
      return { id: 'timetable', label: 'Timetable Change', color: 'indigo', bg: 'bg-indigo-50 border-indigo-200 text-indigo-700', iconBg: 'bg-indigo-600 text-white' };
    }
    if (text.includes('urgent') || text.includes('important') || text.includes('alert') || text.includes('cancel') || text.includes('holiday')) {
      return { id: 'urgent', label: 'Urgent Notice', color: 'amber', bg: 'bg-amber-50 border-amber-200 text-amber-800', iconBg: 'bg-amber-500 text-white' };
    }
    return { id: 'general', label: 'General Announcement', color: 'sky', bg: 'bg-sky-50 border-sky-200 text-sky-700', iconBg: 'bg-sky-500 text-white' };
  };

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      const cat = getCategory(n);
      const query = debouncedSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        n.title?.toLowerCase().includes(query) ||
        n.description?.toLowerCase().includes(query);

      const matchesCat =
        selectedCategory === 'all' || cat.id === selectedCategory;

      return matchesSearch && matchesCat;
    });
  }, [notifications, debouncedSearch, selectedCategory]);

  const handleShare = (n) => {
    const text = `${n.title}\n${n.description}\nDate: ${n.date}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      toast.success('Notification text copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16">
      {/* Hero Header */}
      <div className="bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/60 via-slate-900 to-sky-950/60" />
        <div className="absolute -top-24 right-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles size={13} />
                University Announcements
              </div>
              <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
                Notifications & Notices
              </h1>
              <p className="text-slate-300 text-sm mt-1.5 max-w-xl leading-relaxed">
                Stay updated with the latest academic schedules, examination alerts, timetable adjustments, and official notices from the University of Okara.
              </p>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex items-center gap-3 bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700/80 backdrop-blur-sm self-start md:self-auto shrink-0 shadow-lg">
              <div className="w-12 h-12 bg-indigo-600/20 rounded-xl border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Bell size={22} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white leading-none">
                  {notifications.length}
                </p>
                <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider mt-1">
                  Active Notices
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        {/* Controls Card (Search + Category Filter) */}
        <div className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/80 space-y-3 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search announcements by keyword..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 px-1.5 py-0.5 rounded-full"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs">
            <span className="text-slate-400 font-semibold flex items-center gap-1 shrink-0 mr-1">
              <Filter size={12} /> Filter:
            </span>

            {[
              { id: 'all', label: 'All Notices' },
              { id: 'exams', label: 'Exams & Results' },
              { id: 'timetable', label: 'Timetable Changes' },
              { id: 'urgent', label: 'Urgent Notices' },
              { id: 'general', label: 'General' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl font-semibold transition-all shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs my-6">
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-500 ring-8 ring-indigo-50/50">
              <Bell size={28} />
            </div>
            <h3 className="font-heading text-lg font-bold text-slate-800 mb-1">
              No Notifications Found
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
              {searchTerm || selectedCategory !== 'all'
                ? 'No announcements match your search criteria. Try clearing filters or searching for another term.'
                : 'There are no active notifications at the moment. Please check back later for updates.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((n, i) => {
              const cat = getCategory(n);
              const isFirst = i === 0;

              return (
                <article
                  key={n.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 relative group overflow-hidden"
                >
                  {/* Accent Line on hover */}
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex items-start gap-4">
                    {/* Category Icon Badge */}
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${cat.iconBg}`}
                    >
                      <Bell size={18} />
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Top Header Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${cat.bg}`}
                          >
                            {cat.label}
                          </span>

                          {isFirst && (
                            <span className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-xs">
                              <Pin size={10} />
                              LATEST
                            </span>
                          )}
                        </div>

                        {/* Date Tag */}
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                          <Calendar size={13} className="text-slate-400" />
                          <span>{n.date}</span>
                        </div>
                      </div>

                      {/* Notification Title */}
                      <h2 className="font-semibold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-indigo-600 transition-colors">
                        {n.title}
                      </h2>

                      {/* Description */}
                      <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed whitespace-pre-line">
                        {n.description}
                      </p>

                      {/* Bottom Footer Actions */}
                      <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-xs text-slate-400">
                        <span className="flex items-center gap-1 text-[11px]">
                          <Info size={12} className="text-indigo-500" />
                          Official Notice
                        </span>

                        <button
                          onClick={() => handleShare(n)}
                          className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 font-medium transition-colors hover:bg-indigo-50 px-2 py-1 rounded-lg"
                          title="Copy announcement"
                        >
                          <Share2 size={13} />
                          <span>Share</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
