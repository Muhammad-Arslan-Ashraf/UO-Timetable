import { Search, ChevronDown } from 'lucide-react';
import { DEPARTMENTS, SEMESTERS, SHIFTS, SECTIONS, DEPARTMENT_PROGRAMS } from '../data/sampleData';

const Select = ({ label, value, onChange, options, placeholder, disabled }) => (
  <div className="w-full">
    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
      {label}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        disabled={disabled}
        className="w-full appearance-none bg-white border border-slate-200/90 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 shadow-xs disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed transition-all"
      >
        <option value="">{placeholder}</option>
        {options.map(o => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  </div>
);

const TimetableFilters = ({ filters, onChange, onSearch, loading }) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/50 mb-8">
      <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight mb-6">
        Find Your Timetable
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Select
          label="DEPARTMENT"
          value={filters.department}
          onChange={v => onChange({ ...filters, department: v, program: '' })}
          options={DEPARTMENTS}
          placeholder="Select Department"
        />
        <Select
          label="PROGRAM"
          value={filters.program}
          onChange={v => onChange({ ...filters, program: v })}
          options={filters.department ? (DEPARTMENT_PROGRAMS[filters.department] || []) : []}
          placeholder={filters.department ? "Select Program" : "Choose Dept First"}
          disabled={!filters.department}
        />
        <Select
          label="SEMESTER"
          value={filters.semester}
          onChange={v => onChange({ ...filters, semester: v })}
          options={SEMESTERS}
          placeholder="Select Semester"
        />
        <Select
          label="SECTION"
          value={filters.section}
          onChange={v => onChange({ ...filters, section: v })}
          options={SECTIONS}
          placeholder="Select Section"
        />
        <Select
          label="SHIFT"
          value={filters.shift}
          onChange={v => onChange({ ...filters, shift: v })}
          options={SHIFTS}
          placeholder="Select Shift"
        />
      </div>

      <div className="flex justify-start">
        <button
          onClick={onSearch}
          disabled={loading || !filters.department || !filters.program || !filters.semester || !filters.shift}
          className="flex items-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold px-7 py-3.5 rounded-2xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 cursor-pointer"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Searching...
            </span>
          ) : (
            <>
              <Search size={16} />
              <span>Search Timetable</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default TimetableFilters;
