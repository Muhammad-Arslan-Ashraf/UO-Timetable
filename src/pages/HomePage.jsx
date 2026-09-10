import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Bell,
  ArrowRight,
  Calendar,
  Users,
  Award,
  Clock,
  Sparkles,
  Building2,
  ChevronRight,
  CheckCircle2,
  Layers,
  GraduationCap
} from "lucide-react";
import { useTimetable } from "../context/TimetableContext";
import heroBg from "../assets/University-Of-Okara.jpeg";

const StatCard = ({ icon: Icon, value, label, gradient }) => (
  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 ${gradient} rounded-2xl flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="font-heading text-2xl font-extrabold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
          {value}
        </p>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
          {label}
        </p>
      </div>
    </div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, desc, tag, gradient }) => (
  <div className="bg-white rounded-3xl p-6 shadow-xs border border-slate-200/80 hover:shadow-xl hover:-translate-y-1.5 hover:border-indigo-300/80 transition-all duration-300 group relative overflow-hidden flex flex-col justify-between">
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${gradient} rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
          <Icon size={22} className="text-white" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
          {tag}
        </span>
      </div>

      <h3 className="font-heading font-bold text-slate-900 text-lg mb-2 group-hover:text-indigo-600 transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
        {desc}
      </p>
    </div>

    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition-transform">
      <span>Explore feature</span>
      <ChevronRight size={14} className="ml-1" />
    </div>
  </div>
);

const FACULTIES = [
  { name: 'Computer Science', icon: Building2, count: 'BSCS, BSIT, BSSE', color: 'from-indigo-600 to-indigo-700' },
  { name: 'Chemistry', icon: GraduationCap, count: 'BS & MPhil Chemistry', color: 'from-sky-600 to-indigo-600' },
  { name: 'Mathematics', icon: Layers, count: 'BS & MPhil Math', color: 'from-purple-600 to-indigo-600' },
  { name: 'Physics', icon: Sparkles, count: 'BS & MPhil Physics', color: 'from-blue-600 to-sky-600' },
  { name: 'Management Sciences', icon: Award, count: 'BBA & Public Admin', color: 'from-emerald-600 to-teal-600' },
  { name: 'English', icon: BookOpen, count: 'BS & MA English', color: 'from-amber-600 to-orange-600' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const { timetables, totalTimetablesCount, notifications } = useTimetable();

  const timetableDisplayCount = totalTimetablesCount || timetables.length || 0;

  return (
    <div className="overflow-x-hidden bg-slate-50/50">
      {/* Hero Section */}
      <div
        className="text-white py-24 px-4 relative overflow-hidden bg-slate-950"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark Glass Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/90 to-slate-950 z-0" />

        <div className="relative max-w-5xl mx-auto z-10 py-6 text-center">
          {/* Academic Session Tag */}
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 rounded-full px-4 py-1.5 text-xs text-indigo-300 font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Academic Session 2026–2027
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight text-white">
            University of Okara
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 text-3xl sm:text-4xl md:text-5xl mt-2 font-bold">
              Timetable & Academic Portal
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal opacity-90 mb-8">
            Instant, real-time access to official department class schedules, room allocations, examination alerts, and campus announcements.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('/timetable')}
              className="bg-white hover:bg-slate-100 text-indigo-600 font-bold px-6 py-3 rounded-2xl text-sm sm:text-base shadow-xl shadow-slate-950/40 transition-all duration-200 flex items-center justify-center gap-2.5 group cursor-pointer"
            >
              <BookOpen size={18} className="text-indigo-600" />
              <span>View Timetable</span>
              <ArrowRight size={16} className="text-indigo-600 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => navigate('/notifications')}
              className="bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md text-white font-semibold px-6 py-3 rounded-2xl text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Bell size={18} className="text-white" />
              <span>Notifications</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Calendar}
            value={timetableDisplayCount}
            label="Timetables Uploaded"
            gradient="bg-gradient-to-br from-indigo-500 to-indigo-700"
          />
          <StatCard
            icon={Bell}
            value={notifications.length}
            label="Campus Notices"
            gradient="bg-gradient-to-br from-sky-500 to-blue-700"
          />
          <StatCard
            icon={Users}
            value="5,000+"
            label="Students Served"
            gradient="bg-gradient-to-br from-emerald-500 to-teal-700"
          />
          <StatCard
            icon={Award}
            value="40+"
            label="Academic Depts"
            gradient="bg-gradient-to-br from-purple-500 to-indigo-700"
          />
        </div>
      </div>

      {/* Popular Departments Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-12">
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Building2 size={13} /> Popular Departments
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Faculty Programs & Departments
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACULTIES.map((fac) => {
            const Icon = fac.icon;
            return (
              <div
                key={fac.name}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs transition-all duration-300 flex items-center justify-between cursor-default"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-11 h-11 bg-gradient-to-br ${fac.color} rounded-xl flex items-center justify-center text-white shadow-xs`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-slate-900 text-sm">
                      {fac.name}
                    </h3>
                    <p className="text-slate-500 text-xs mt-0.5">{fac.count}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* How it Works / 3 Easy Steps */}
      <div className="bg-slate-900 text-white py-16 px-4 relative overflow-hidden my-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider bg-indigo-950/80 px-3 py-1 rounded-full border border-indigo-800">
              Simple Guide
            </span>
            <h2 className="font-heading text-3xl font-extrabold text-white mt-3">
              How To Access Your Timetable
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Three simple steps to view and download your class schedule
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {[
              {
                step: '01',
                title: 'Select Department',
                desc: 'Choose your academic department and degree program from the timetable filters.',
                icon: Building2,
              },
              {
                step: '02',
                title: 'Filter Semester & Shift',
                desc: 'Pick your current semester (1st-8th), section, and Morning or Evening shift.',
                icon: Calendar,
              },
              {
                step: '03',
                title: 'View & Print Schedule',
                desc: 'Get a clean, day-by-day timetable view with teacher names, timings, and room numbers.',
                icon: CheckCircle2,
              },
            ].map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.step}
                  className="bg-slate-800/80 backdrop-blur-sm rounded-3xl p-6 border border-slate-700/70 relative group hover:bg-slate-800 hover:border-indigo-500/50 transition-all duration-300"
                >
                  <span className="text-3xl font-extrabold font-heading text-slate-700 group-hover:text-indigo-400 transition-colors">
                    {st.step}
                  </span>
                  <div className="w-10 h-10 bg-indigo-600/20 text-indigo-400 rounded-xl flex items-center justify-center my-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white mb-2">
                    {st.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Platform Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={13} /> Why UO Portal
          </div>
          <h2 className="font-heading text-3xl font-extrabold text-slate-900 mb-2">
            Features Designed for Students & Faculty
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto">
            Everything you need for effortless academic planning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={BookOpen}
            title="Smart Schedule Filtering"
            desc="Instantly locate your exact class schedule by filtering by Department, Program, Semester, Section, and Shift."
            tag="Instant Search"
            gradient="bg-gradient-to-br from-indigo-600 to-indigo-800"
          />
          <FeatureCard
            icon={Bell}
            title="Official Announcements"
            desc="Never miss exam date sheets, timetable revisions, or university holiday notices with live broadcast updates."
            tag="Real-Time Alerts"
            gradient="bg-gradient-to-br from-sky-600 to-blue-800"
          />
          <FeatureCard
            icon={Clock}
            title="Always Up To Date"
            desc="Maintained directly by university administrators so you always see accurate room numbers and instructor assignments."
            tag="Cloud Sync"
            gradient="bg-gradient-to-br from-emerald-600 to-teal-800"
          />
        </div>
      </div>

      {/* Latest Announcements */}
      {notifications.length > 0 && (
        <div className="bg-white py-16 px-4 border-t border-slate-200/80">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                  Campus Broadcast
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                  Latest University Notices
                </h2>
              </div>
              <button
                onClick={() => navigate('/notifications')}
                className="text-xs sm:text-sm text-indigo-600 font-bold hover:text-indigo-800 flex items-center gap-1 group transition-colors"
              >
                <span>View all notices</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="space-y-4">
              {notifications.slice(0, 3).map((n) => (
                <div
                  key={n.id}
                  onClick={() => navigate('/notifications')}
                  className="bg-slate-50/70 hover:bg-white rounded-2xl p-5 border border-slate-200/80 hover:shadow-md hover:border-indigo-300 transition-all duration-300 flex items-start gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    <Bell size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-slate-900 text-sm sm:text-base group-hover:text-indigo-600 transition-colors">
                        {n.title}
                      </h3>
                      <span className="text-slate-400 text-xs font-medium shrink-0 flex items-center gap-1">
                        <Calendar size={12} />
                        {n.date}
                      </span>
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {n.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
