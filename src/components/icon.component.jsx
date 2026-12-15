const ICON_PATHS = {
  whatsapp: (
    <>
      <path d="M12 3.500a8.500 8.500 0 0 0-7.300 12.800L3.500 20.500l4.300-1.100A8.500 8.500 0 1 0 12 3.500Z" />
      <path d="M9 8.500c-.5.500-.8 2 .8 4s3.200 3 4.200 3c.7 0 1.500-.6 1.500-1.300l-2-1-.8 1c-1.200-.5-2.200-1.500-2.700-2.600l.8-.9-.9-2.200H9Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M12 7.500V12l3 2" />
    </>
  ),
  upload: <path d="M12 15V5M8 9l4-4 4 4M5 15v4h14v-4" />,
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" />
    </>
  ),
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  printer: (
    <>
      <path d="M7 9V3.500h10V9M7 17H4V9h16v8h-3" />
      <path d="M7 14h10v6.500H7z" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v10H3zM14 9.500h4l3 3.500v3h-7" />
      <circle cx="7" cy="17.500" r="1.800" />
      <circle cx="17" cy="17.500" r="1.800" />
    </>
  ),
  grid: <path d="M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z" />,
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  "arrow-left": <path d="M19 12H5M11 6l-6 6 6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  box: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.500 8 4.500 8-4.500M12 12v9" />
    </>
  ),
  ruler: (
    <>
      <path d="M15.500 3 21 8.500 8.500 21 3 15.500 15.500 3Z" />
      <path d="m12.500 6 2 2M9.500 9l2 2M6.500 12l2 2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 4.500-9 4.500-9-4.500L12 3Z" />
      <path d="m3 12 9 4.500 9-4.500M3 16.500 12 21l9-4.500" />
    </>
  ),
  chat: (
    <>
      <path d="M12 3.500a8.500 8.500 0 0 0-7.400 12.700L3.500 20.500l4.300-1.100A8.500 8.500 0 1 0 12 3.500Z" />
      <path d="M8.500 10.500h7M8.500 14h4.500" />
    </>
  ),
  pencil: <path d="M4 20l1-4.500L16 4.500 19.500 8 8.500 19 4 20ZM14 6.500l3.500 3.500" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
    </>
  ),
  sparkles: (
    <>
      <path d="m10 4 1.800 5.200L17 11l-5.200 1.800L10 18l-1.800-5.200L3 11l5.200-1.800L10 4Z" />
      <path d="M18 15v6M15 18h6" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6" r="2.500" />
      <circle cx="6" cy="18" r="2.500" />
      <path d="M8 7.500 20 18M8 16.500 20 6" />
    </>
  ),
  "shield-check": (
    <>
      <path d="M12 3 19.500 6v5.500c0 4.500-3 7.800-7.500 9.500-4.500-1.700-7.500-5-7.500-9.500V6L12 3Z" />
      <path d="m8.500 12 2.500 2.500 4.500-4.500" />
    </>
  ),
  refresh: <path d="M20 12a8 8 0 1 1-2.500-5.800M20 3.500V8h-4.500" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.500" />
      <path d="m4 18 5-5 3.500 3.500L16 13l4.500 4.500" />
    </>
  ),
};

export function Icon({ name, className = "size-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
