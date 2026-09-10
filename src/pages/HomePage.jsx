import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  BookOpen,
  Bell,
  ArrowRight,
  Calendar,
  Users,
  Award,
  Clock,
  Sparkles,
} from "lucide-react";
import { useTimetable } from "../context/TimetableContext";
import heroBg from "../assets/University-Of-Okara.jpeg";

const StatCard = ({ icon: Icon, value, label, color }) => (
  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-white text-center hover:scale-105 hover:bg-white/15 hover:border-white/40 hover:shadow-xl hover:shadow-indigo-900/30 transition-all duration-300 group cursor-default">
    <div
      className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
    >
      <Icon size={18} className="text-white" />
    </div>
    <p className="font-heading text-3xl font-bold tracking-tight group-hover:scale-105 transition-transform duration-300">{value}</p>
    <p className="text-sm text-blue-200 mt-1 font-medium">{label}</p>
  </div>
);

const FeatureCard = ({ icon: Icon, title, desc, color }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 hover:border-indigo-200/80 transition-all duration-300 group">
    <div
      className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md`}
    >
      <Icon size={22} className="text-white" />
    </div>
    <h3 className="font-heading font-bold text-slate-800 text-lg mb-2 group-hover:text-indigo-600 transition-colors">
      {title}
    </h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const HomePage = () => {
  const navigate = useNavigate();
  const { timetables, totalTimetablesCount, notifications } = useTimetable();

  const timetableDisplayCount = totalTimetablesCount || timetables.length || 0;

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <div
        className="text-white py-24 px-4 relative overflow-hidden bg-indigo-900"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-indigo-950/70 backdrop-blur-[2px] z-0"></div>
        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-blue-200 mb-6 backdrop-blur-sm animate-pulse hover:animate-none hover:bg-white/20 transition-all cursor-default">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            <span className="w-2 h-2 bg-emerald-400 rounded-full -ml-4" />
            Academic Year 2026–2027
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mb-5 leading-tight tracking-tight">
            University of Okara
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-indigo-200 to-sky-300 text-3xl sm:text-4xl mt-2 font-extrabold">
              Timetable Portal
            </span>
          </h1>

          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed font-normal opacity-90">
            Access your class schedules, track notifications, and plan your
            academic journey with ease.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/timetable")}
              className="flex items-center gap-2 bg-white text-indigo-700 font-bold px-7 py-3.5 rounded-xl text-sm hover:bg-blue-50 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 shadow-lg active:translate-y-0 group"
            >
              <BookOpen size={16} />
              View Timetable
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate("/notifications")}
              className="flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl text-sm hover:bg-white/20 hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm active:translate-y-0"
            >
              <Bell size={16} />
              Notifications
            </button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-gradient-to-r from-indigo-800 via-indigo-700 to-blue-700 py-8 px-4 shadow-inner">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard
            icon={Calendar}
            value={timetableDisplayCount}
            label="Timetables"
            color="bg-indigo-500"
          />
          <StatCard
            icon={Bell}
            value={notifications.length}
            label="Notifications"
            color="bg-blue-500"
          />
          <StatCard
            icon={Users}
            value="5,000+"
            label="Students"
            color="bg-sky-500"
          />
          <StatCard
            icon={Award}
            value="20+"
            label="Departments"
            color="bg-violet-500"
          />
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={13} /> Features
          </div>
          <h2 className="font-heading text-3xl font-bold text-slate-800 mb-3">
            Everything You Need
          </h2>
          <p className="text-slate-500 max-w-md mx-auto">
            Access all academic resources in one place with real-time updates
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={BookOpen}
            title="Smart Timetable"
            desc="Instantly find your class schedule by selecting your department, semester, and shift. Clean, readable display."
            color="bg-indigo-600"
          />
          <FeatureCard
            icon={Bell}
            title="Live Notifications"
            desc="Stay updated with the latest university announcements, exam schedules, and timetable changes."
            color="bg-blue-600"
          />
          <FeatureCard
            icon={Clock}
            title="Real-time Updates"
            desc="Timetables are updated by the admin as soon as changes are made — always accurate and current."
            color="bg-sky-600"
          />
        </div>
      </div>

      {/* Latest Notifications */}
      {notifications.length > 0 && (
        <div className="bg-slate-50 py-14 px-4 border-t border-slate-100">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-2xl font-bold text-slate-800">
                Latest Updates
              </h2>
              <button
                onClick={() => navigate("/notifications")}
                className="text-sm text-indigo-600 font-bold hover:text-indigo-800 hover:underline flex items-center gap-1 group transition-colors"
              >
                View all <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="space-y-3">
              {notifications.slice(0, 3).map((n) => (
                <div
                  key={n.id}
                  className="bg-white rounded-xl p-4 border border-slate-200/70 shadow-sm hover:shadow-md hover:border-l-4 hover:border-l-indigo-600 hover:translate-x-1 transition-all duration-300 flex items-start gap-3.5 group cursor-pointer"
                  onClick={() => navigate("/notifications")}
                >
                  <div className="w-9 h-9 bg-indigo-50 group-hover:bg-indigo-600 rounded-lg flex items-center justify-center shrink-0 transition-colors">
                    <Bell size={15} className="text-indigo-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">
                      {n.title}
                    </p>
                    <p className="text-slate-500 text-xs mt-0.5 line-clamp-2 leading-relaxed">
                      {n.description}
                    </p>
                    <p className="text-slate-400 text-[11px] font-medium mt-1">{n.date}</p>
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
