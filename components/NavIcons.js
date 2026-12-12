// One icon per page, in the same order as ROUTES in lib/site.js.
const PATHS = [
  "M3.5 10.500 12 3.500l8.500 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.500a1 1 0 0 1-1-1z", // home
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.500h.01", // about
  "M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z", // units
  "M3.500 5h17v14h-17zM3.500 16l5-5 4 4 3-3 5 5M15.500 9h.01", // projects
  "M4 19.500h16M6 16v-4M11 16V8M16 16v-6M5 8.500l5-4 4 2.500 5-4", // investors
  "M9.500 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2.500 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6", // member
  "M3.500 20.500l1.300-4.200A8.500 8.500 0 1 1 8 19.400z", // contact
];

export default function NavIcon({ route }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[route]} />
    </svg>
  );
}
