import TimetableCard from './TimetableCard';
import { DAY_COLORS } from '../data/sampleData';
import { Calendar } from 'lucide-react';

const DaySchedule = ({ day, entries }) => {
  const color = DAY_COLORS[day] || '#6366f1';

  return (
    <div className="mb-8 bg-white/60 backdrop-blur-sm rounded-3xl p-5 border border-slate-200/60 shadow-xs">
      {/* Day Header Badge */}
      <div
        className="flex items-center justify-between gap-3 mb-4 px-4 py-2.5 rounded-2xl"
        style={{ background: color + '15' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shadow-xs"
            style={{ background: color }}
          >
            <Calendar size={16} className="text-white" />
          </div>
          <h3 className="font-heading font-extrabold text-base sm:text-lg tracking-tight" style={{ color }}>
            {day}
          </h3>
        </div>

        <span
          className="text-xs font-bold px-3 py-1 rounded-full bg-white/80 shadow-2xs"
          style={{ color }}
        >
          {entries.length} class{entries.length !== 1 ? 'es' : ''} scheduled
        </span>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {entries.map((entry, i) => (
          <TimetableCard key={i} entry={entry} color={color} />
        ))}
      </div>
    </div>
  );
};

export default DaySchedule;
