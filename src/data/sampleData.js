export const SAMPLE_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Mid-Term Examinations Schedule',
    description: 'Mid-term examinations for all departments will commence from November 15, 2024.',
    date: '2024-11-01',
    createdAt: new Date().toISOString(),
  },
];

export const DEPARTMENT_PROGRAMS = {

  // ── Faculty of Sciences ──────────────────────────────────────────────
  // 'Chemistry': ['BS Chemistry (Morning)', 'BS Chemistry (Self-Support)', 'BS Applied Chemistry (Morning)', 'BS Applied Chemistry (Self-Support)', 'MPhil Chemistry (Self-Support)', 'PhD Chemistry'],
  // 'Mathematics': ['BS Mathematics (Morning)', 'BS Mathematics (Self-Support)', 'MPhil Mathematics (Self-Support)'],
  // 'Physics': ['BS Physics (Morning)', 'BS Physics (Self-Support)', 'BS Computational Physics (Morning)', 'BS Computational Physics (Self-Support)', 'MPhil Physics (Self-Support)', 'PhD Physics'],
  // 'Statistics': ['BS Statistics (Morning)', 'BS Statistics (Self-Support)'],
  // 'Botany': ['BS Botany (Morning)', 'BS Botany (Self-Support)', 'MPhil Botany (Morning)', 'MPhil Botany (Self-Support)', 'PhD Botany'],
  // 'Zoology': [
  //   'BS Zoology (Morning)',
  //   'BS Zoology (Self-Support)',
  //   'BS Zoology (Warning, Self-Support)',
  //   'BS Zoology – 5th Semester Intake (Morning, Self-Support)',
  //   'BS Zoology – With Specialization in Wildlife & Ecology (Morning, Self-Support)',
  //   'BS Zoology – With Specialization in Fisheries & Aquaculture (Morning, Self-Support)',
  //   'MPhil Zoology (Morning)',
  //   'MPhil Zoology (Self-Support)',
  //   'PhD Zoology'
  // ],

  // ── Faculty of Life Sciences ─────────────────────────────────────────
  // 'Biology': ['BS Biology (Morning)', 'BS Biology (Self-Support)', 'BS Computational Biology (Morning)', 'BS Computational Biology (Self-Support)'],
  // 'Wildlife & Ecology': ['BS Wildlife & Ecology (Morning)', 'BS Wildlife & Ecology (Self-Support)', 'MPhil Wildlife & Ecology (Morning)', 'MPhil Wildlife & Ecology (Self-Support)'], // City Block admissions use the same BS entries above
  // 'Forestry & Agriculture': ['BS Forestry & Agriculture (Morning)', 'BS Forestry & Agriculture (Self-Support)', 'MPhil Forestry & Aquaculture (Morning)', 'MPhil Forestry & Aquaculture (Self-Support)'],
  // 'Fisheries & Aquaculture': ['BS Fisheries & Aquaculture (Morning)', 'BS Fisheries & Aquaculture (Self-Support)', 'MPhil Fisheries & Aquaculture (Morning)', 'MPhil Fisheries & Aquaculture (Self-Support)'],
  // 'Biochemistry': ['BS Biochemistry (Morning)', 'BS Biochemistry (Self-Support)', 'MPhil Biochemistry (Morning)', 'MPhil Biochemistry (Self-Support)', 'PhD Biochemistry'],
  // 'Biotechnology': ['BS Biotechnology (Morning)', 'BS Biotechnology (Self-Support)', 'BS Biotechnology Industrial (Morning)', 'BS Biotechnology Industrial (Self-Support)', 'MPhil Biotechnology (Morning)', 'MPhil Biotechnology (Self-Support)', 'PhD Biotechnology'],
  // 'Microbiology': ['BS Microbiology (Morning)', 'BS Microbiology (Self-Support)', 'MPhil Microbiology (Morning)', 'MPhil Microbiology (Self-Support)'],
  // 'Molecular Genetics': ['BS Molecular Genetics (Morning)', 'BS Molecular Genetics (Self-Support)', 'MPhil Molecular & Pharmaceutical Genetics (Morning)', 'MPhil Molecular & Pharmaceutical Genetics (Self-Support)', 'MPhil Molecular Biology (Morning)', 'MPhil Molecular Biology (Self-Support)'],
  // 'Bioinformatics': ['BS Bioinformatics (Morning)', 'BS Bioinformatics (Self-Support)'],
  // 'Environmental Sciences': ['BS Environmental Sciences (Morning)', 'BS Environmental Sciences (Self-Support)'],

  // ── Faculty of Arts & Social Sciences ────────────────────────────────
  // 'Fine Arts': ['BFA Painting (Morning)', 'BFA Graphic Design (Morning)', 'BFA Aptitude Test for Painting (Self-Support)'],
  // 'Management Sciences': ['BS Public Administration (Morning)', 'BS Public Administration (Self-Support)', 'MPhil Management Sciences (Self-Support)'],
  // 'Commerce': ['BS Commerce (Morning)', 'BS Commerce (Self-Support)', 'BS Commerce (Morning, Self-Support)'],
  // 'Tourism & Hospitality Management': ['BS Tourism & Hospitality Management (Morning)', 'BS Tourism & Hospitality Management (Self-Support)'],
  // 'Economics': ['BS Economics (Morning)', 'BS Economics (Self-Support)'],
  // 'Law': ['LLB (5 Years) (Morning)', 'LLB Eligibility: FA/I.A. 24 Hour Right (Morning, Self-Support)'],
  // 'Political Science': ['BS Political Science (Morning)', 'BS Political Science (Self-Support)'],
  // 'International Relations': ['BS International Relations (Morning)', 'BS International Relations (Self-Support)'],
  // 'Urdu': ['MPhil Urdu (Self-Support)'],
  // 'Islamic Studies': ['MPhil Islamic Studies (Morning)', 'MPhil Islamic Studies (Self-Support)'],
  // 'Pakistan Studies': ['MPhil Pakistan Studies (Morning)', 'MPhil Pakistan Studies (Self-Support)'],

  // ── Faculty of Languages ─────────────────────────────────────────────
  // 'English': [
  //   'BA English (Morning)',
  //   'BA English (Self-Support)',
  //   'BA English – Literature & Language (Morning)',
  //   'BA English – Literature & Language (Self-Support)',
  //   'BA English Literature (Morning)',
  //   'BA English Literature (Self-Support)',
  //   'BS English (Morning)',
  //   'BS English (Self-Support)'
  // ],
  // 'Sociology': ['BS Sociology (Morning)', 'BS Sociology (Self-Support)'],
  // 'Mass Communication': ['BS Mass Communication (Morning)', 'BS Mass Communication (Self-Support)'],
  // 'Social Work': ['BS Social Work (Morning)', 'BS Social Work (Self-Support)'],
  // 'Library & Information Science': ['BS Library & Information Science (Morning)', 'BS Library & Information Science (Self-Support)'],

  // ── Faculty of Health Sciences ───────────────────────────────────────
  // 'Psychology': ['BS Psychology (Morning)', 'BS Psychology (Self-Support)'],
  // 'Sport Science & Physical Education': ['BS Sport Science & Physical Education (Morning)', 'BS Sport Science & Physical Education (Self-Support)'],
  // 'Teacher Education': ['B.Ed. (Hons) (Morning)', 'B.Ed. Revised Program (Morning)', 'B.Ed. Revised Program (Self-Support)'],

  // ── Faculty of Education ─────────────────────────────────────────────
  // 'Special Education': ['BS Special Education (Morning)', 'BS Special Education (Self-Support)'],
  // 'Educational Planning & Management': ['BS Educational Planning & Management (Morning)', 'BS Educational Planning & Management (Self-Support)'],
  // 'Educational Studies': ['BS Education (Morning)', 'BS Education (Self-Support)', 'MPhil Education (Morning)', 'MPhil Education (Self-Support)', 'PhD Education', 'MPhil Educational Research & Assessment (Morning)', 'MPhil Educational Research & Assessment (Self-Support)'],
  // 'Early Childhood Education': ['BS Early Childhood Education Network Program (Self-Support)'],

  // ── Faculty of Computing ─────────────────────────────────────────────
  'Computer Science': ['BSCS (Morning)', 'BSCS (Self-Support)',  'MPhil Computer Science (Self-Support)'],
  'Information Technology': ['BSIT (Morning)', 'BSIT (Self-Support)'],
  'Software Engineering': ['BSSE (Morning)', 'BSSE (Self-Support)'],
  'Remote Sensing': ['BS Remote Sensing (Morning)', 'BS Remote Sensing (Self-Support)'],

  // ── UO City Block Specific Admissions ────────────────────────────────
  // 'Human Nutrition & Dietetics': ['BS Human Nutrition & Dietetics (Morning)', 'BS Human Nutrition & Dietetics (Self-Support)'],
  // 'Medical Lab Technology': ['BS Medical Lab Technology (Morning)', 'BS Medical Lab Technology (Self-Support)'],
  // 'Poultry Science': ['BS Poultry Science (Morning)', 'BS Poultry Science (Self-Support)'],

};

export const DEPARTMENTS = Object.keys(DEPARTMENT_PROGRAMS).sort((a, b) => a.localeCompare(b));
export const PROGRAMS = [...new Set(Object.values(DEPARTMENT_PROGRAMS).flat())];
export const SEMESTERS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th',];
export const SECTIONS = ['None', 'A', 'B', 'C', 'D', 'A+B','A+C','A+D','B+A','B+C','B+D','C+A','C+B','C+D','D+A','D+B','D+C','All'];
export const SHIFTS = ['Morning', 'Evening'];
export const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const DAY_COLORS = {
  Monday: '#6366f1',
  Tuesday: '#c64089df',
  Wednesday: '#0ea5e9',
  Thursday: '#10b981',
  Friday: '#f59e0b',
  Saturday: '#ec4899',
  Sunday: '#8b5cf6',
};

// ── Semester + Section Combinations ─────────────────────────────────────
// Har semester ke sath har section ka combination (e.g. "1st A", "2nd None", "3rd All")
export const SEMESTER_SECTION_COMBINATIONS = SEMESTERS.flatMap((semester) =>
  SECTIONS.map((section) => ({
    semester,
    section,
    label: section === 'None' ? semester : `${semester} ${section}`,
  }))
);

// Sirf string labels chahiye ho to yeh use karein (e.g. "1st A", "2nd None", "8th All")
export const SEMESTER_SECTION_LABELS = SEMESTER_SECTION_COMBINATIONS.map((c) => c.label);

// Helper: kisi bhi semester ke liye uske sections nikalne ke liye
export const getSectionsForSemester = (semester) =>
  SEMESTER_SECTION_COMBINATIONS.filter((c) => c.semester === semester);

// Helper: do ya zyada semesters ke sath multiple sections diye jayein to
// unka valid combined list bana kar deta hai
// Example: buildSemesterSectionSelections([{ semester: '1st', section: 'A' }, { semester: '2nd', section: 'None' }])
// => [{ semester: '1st', section: 'A', label: '1st A' }, { semester: '2nd', section: 'None', label: '2nd' }]
export const buildSemesterSectionSelections = (selections = []) =>
  selections
    .filter(({ semester, section }) => SEMESTERS.includes(semester) && SECTIONS.includes(section))
    .map(({ semester, section }) => ({
      semester,
      section,
      label: section === 'None' ? semester : `${semester} ${section}`,
    }));