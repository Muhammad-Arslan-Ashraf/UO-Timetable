import { Clock, User, MapPin } from 'lucide-react';

const TimetableCard = ({ entry, color = '#6366f1' }) => (
  <div
    className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
    style={{ borderLeftColor: color, borderLeftWidth: '5px' }}
  >
    <div>
      {/* Time Badge */}
      <div className="flex items-center justify-between mb-3">
        <span
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full shadow-xs"
          style={{ background: color + '15', color }}
        >
          <Clock size={12} />
          {entry.time}
        </span>
      </div>

      {/* Course Title */}
      <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-base mb-3 leading-snug group-hover:text-indigo-600 transition-colors">
        {entry.subject}
      </h4>
    </div>

    {/* Metadata */}
    <div className="pt-3 border-t border-slate-100/80 space-y-2 text-xs">
      {entry.teacher && (
        <div className="flex items-center gap-2 text-slate-600 font-medium">
          <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
            <User size={11} />
          </div>
          <span className="truncate">{entry.teacher}</span>
        </div>
      )}
      {entry.room && (
        <div className="flex items-center gap-2 text-slate-600 font-medium">
          <div className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
            <MapPin size={11} />
          </div>
          <span className="truncate">Room: <strong className="text-slate-800 font-semibold">{entry.room}</strong></span>
        </div>
      )}
    </div>
  </div>
);

export default TimetableCard;
