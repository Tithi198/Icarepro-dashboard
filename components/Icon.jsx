const paths = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.8" />
      <rect x="14" y="3" width="7" height="7" rx="1.8" />
      <rect x="3" y="14" width="7" height="7" rx="1.8" />
      <rect x="14" y="14" width="7" height="7" rx="1.8" />
    </>
  ),
  calendar: (
    <>
      <path d="M7 3v3M17 3v3" strokeLinecap="round" />
      <rect x="4" y="5" width="16" height="16" rx="3" />
      <path d="M4 10h16" />
      <path d="M8 14h3M8 17h6" strokeLinecap="round" />
    </>
  ),
  operation: (
    <>
      <path d="M6 5l13 13" strokeLinecap="round" />
      <circle cx="7" cy="7" r="3" />
      <circle cx="17" cy="7" r="3" />
      <path d="M14.5 9.5l-8.5 8.5" strokeLinecap="round" />
    </>
  ),
  patients: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" strokeLinecap="round" />
    </>
  ),
  doctor: (
    <>
      <path d="M9 6a3 3 0 0 1 6 0v2a3 3 0 0 1-6 0V6Z" />
      <path d="M6 21v-2a6 6 0 0 1 12 0v2" strokeLinecap="round" />
      <path d="M12 14v5M9.5 16.5h5" strokeLinecap="round" />
    </>
  ),
  staff: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M3.5 21a5.5 5.5 0 0 1 11 0" strokeLinecap="round" />
      <path d="M14.5 21a4.2 4.2 0 0 1 6-3.8" strokeLinecap="round" />
    </>
  ),
  rooms: (
    <>
      <path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" strokeLinecap="round" />
      <path d="M4 12h16M8 8h3M8 16h3M15 8h1M15 16h1" strokeLinecap="round" />
    </>
  ),
  billing: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="3" />
      <path d="M8 9h8M8 13h8M8 17h4" strokeLinecap="round" />
      <path d="M9 3v4M15 3v4" strokeLinecap="round" />
    </>
  ),
  records: (
    <>
      <path d="M6 3h9l3 3v15H6V3Z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6M9 16h6" strokeLinecap="round" />
    </>
  ),
  ambulance: (
    <>
      <path d="M3 16V8h11v8" strokeLinecap="round" />
      <path d="M14 11h3l4 4v1h-7" strokeLinecap="round" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
      <path d="M8 10h4M10 8v4" strokeLinecap="round" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3 10h18" />
      <path d="M7 15h4" strokeLinecap="round" />
    </>
  ),
  menu: (
    <>
      <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M16.5 16.5 21 21" strokeLinecap="round" />
    </>
  ),
  bell: (
    <>
      <path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2h16l-2-2Z" />
      <path d="M9.5 20a2.8 2.8 0 0 0 5 0" strokeLinecap="round" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" strokeLinecap="round" />,
  settings: (
    <>
      <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06A2 2 0 1 1 7.03 3.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.16.39.38.73.6 1 .33.32.72.5 1.1.5H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51.5Z" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 12H3" strokeLinecap="round" />
      <path d="M14 4h4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-4" strokeLinecap="round" />
    </>
  ),
  edit: (
    <>
      <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
      <path d="M13.5 8.5l3 3" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" strokeLinecap="round" />
      <path d="M10 11v6M14 11v6" strokeLinecap="round" />
      <path d="M6 7l1 14h10l1-14" />
      <path d="M9 7V4h6v3" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />,
  dots: <path d="M12 6.4v.1M12 12v.1M12 17.6v.1" strokeLinecap="round" strokeWidth="3" />,
  moon: (
    <path d="M21 14.8A8 8 0 0 1 9.2 3 7 7 0 1 0 21 14.8Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" strokeLinecap="round" />
    </>
  )
};

export default function Icon({ name, size = 20, strokeWidth = 1.8, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || paths.dashboard}
    </svg>
  );
}
