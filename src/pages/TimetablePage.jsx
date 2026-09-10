import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import TimetableFilters from '../components/TimetableFilters';
import DaySchedule from '../components/DaySchedule';
import { useTimetable } from '../context/TimetableContext';
import { DAY_ORDER } from '../data/sampleData';
import { Search, BookOpen, Calendar, Printer, Sparkles, CheckCircle2 } from 'lucide-react';

const STORAGE_KEY = 'okara_last_timetable_search';

const getSavedSearch = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const EmptyState = ({ searched }) => (
  <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs max-w-2xl mx-auto my-8">
    <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-inner">
      {searched ? <Search size={36} /> : <BookOpen size={36} />}
    </div>
    <h3 className="font-heading text-2xl font-extrabold text-slate-900 mb-2">
      {searched ? 'No Timetable Matches Your Selection' : 'Find Your Class Schedule'}
    </h3>
    <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
      {searched
        ? 'No timetable record matches your selected Department, Program, and Semester. Please check your options or contact your department coordinator.'
        : 'Select your Department, Program, Semester, Section, and Shift in the filter form above and click Search Timetable to view your schedule.'}
    </p>
  </div>
);

const TimetablePage = () => {
  const { findTimetable, timetables, setSelectedDeptId, getDeptId } = useTimetable();
  const location = useLocation();

  // Read saved filters or location.state passed filters
  const savedSearchRef = useState(() => getSavedSearch())[0];

  const [filters, setFilters] = useState(
    location.state?.filters || savedSearchRef?.filters || { department: '', program: '', semester: '', section: '', shift: '' }
  );
  const [timetable, setTimetable] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [autoRestored, setAutoRestored] = useState(false);

  // Sync selectedDeptId in context whenever the department filter changes
  useEffect(() => {
    if (filters.department) {
      setSelectedDeptId(getDeptId(filters.department));
    }
  }, [filters.department, setSelectedDeptId, getDeptId]);

  // Auto-restore last search result once Firestore data is loaded
  useEffect(() => {
    if (autoRestored || timetables.length === 0) return;
    const saved = savedSearchRef;
    if (!saved?.filters?.department) { setAutoRestored(true); return; }

    const { department, program, semester, section, shift } = saved.filters;
    if (!department || !program || !semester || !shift) { setAutoRestored(true); return; }

    const result = findTimetable(department, program, semester, section, shift);
    if (result) {
      setTimetable(result);
      setSearched(true);
    }
    setAutoRestored(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timetables]);

  const handleSearch = async () => {
    if (!filters.department || !filters.program || !filters.semester || !filters.shift) {
      toast.error('Please select all required filters');
      return;
    }
    setLoading(true);
    // Simulate brief loading for UX
    await new Promise(r => setTimeout(r, 600));
    const result = findTimetable(filters.department, filters.program, filters.semester, filters.section, filters.shift);
    setTimetable(result || null);
    setSearched(true);
    setLoading(false);

    if (result) {
      // Persist the filters so next visit auto-restores the result
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ filters }));
      } catch { /* storage quota exceeded — silent fail */ }
      toast.success(`Found timetable for ${filters.program} ${filters.semester} (${filters.shift})`);
    } else {
      toast.error('No timetable found for this selection');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const orderedDays = timetable
    ? DAY_ORDER.filter(d => timetable.days[d] && timetable.days[d].length > 0)
    : [];

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* Top Banner Header */}
      <div className="bg-slate-900 text-white py-14 px-4 relative overflow-hidden">
        {/* Subtle Ambient Glows */}
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-sky-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-md">
            <Sparkles size={13} />
            Academic Schedules 2026
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Class Timetables & Schedules
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-2 leading-relaxed opacity-90">
            Select your department, program, semester, and shift to view your official class timing and room allocations.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        {/* Filter Card Matching Screenshot */}
        <TimetableFilters
          filters={filters}
          onChange={setFilters}
          onSearch={handleSearch}
          loading={loading}
        />

        {/* Search Results */}
        <div className="mt-8">
          {timetable ? (
            <div>
              {/* Result Summary Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 mb-1.5 uppercase tracking-wider">
                    <CheckCircle2 size={15} /> Verified Class Schedule
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {timetable.department} <span className="text-indigo-600">({timetable.program})</span>
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-xs font-semibold">
                    <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-xl">
                      {timetable.semester} Semester
                    </span>
                    {timetable.section && timetable.section !== 'None' && (
                      <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-xl border border-indigo-100">
                        Section {timetable.section}
                      </span>
                    )}
                    <span className="bg-sky-50 text-sky-700 px-3 py-1 rounded-xl border border-sky-100">
                      {timetable.shift} Shift
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start md:self-auto">
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2.5 rounded-2xl text-xs transition-colors cursor-pointer"
                  >
                    <Printer size={15} />
                    <span>Print Schedule</span>
                  </button>
                </div>
              </div>

              {/* Day Schedules */}
              {orderedDays.map(day => (
                <DaySchedule key={day} day={day} entries={timetable.days[day]} />
              ))}
            </div>
          ) : (
            <EmptyState searched={searched} />
          )}
        </div>
      </div>
    </div>
  );
};

export default TimetablePage;
