const paths = {
  stack: (
    <>
      <path d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16 8.5 4.5 8.5-4.5" />
    </>
  ),
  grid: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <path d="M3.5 9.5h17M9.5 9.5v11" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.2 17.5a8.5 8.5 0 1 1 15.6 0" />
      <path d="m12 13.5 3.8-3.8" />
      <circle cx="12" cy="13.5" r="1.3" />
    </>
  ),
  chevron: <path d="m9.5 6 6 6-6 6" />,
  arrowUpRight: <path d="M7.5 16.5 16.5 7.5M9 7.5h7.5V15" />,
  arrowUp: <path d="M12 19V5.5M6.5 11 12 5.5 17.5 11" />,
  download: <path d="M12 4.5V15M6.5 10l5.5 5.5 5.5-5.5M5 19.5h14" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="3" />
      <path d="M15.5 8.5V6.5a2.5 2.5 0 0 0-2.5-2.5H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="M7 7 17 17M17 7 7 17" />,
  chat: (
    <>
      <path d="M5.5 16.5 4 20l3.8-1.4" />
      <path d="M7.2 18.2A8 8 0 1 1 12 20.2" />
    </>
  ),
  repo: (
    <>
      <path d="M6 18.5V5.5A1.5 1.5 0 0 1 7.5 4H18v12.5H7.5A1.5 1.5 0 0 0 6 18a1.5 1.5 0 0 0 1.5 1.5H18" />
      <path d="M9.5 8h5" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

type IconProps = Readonly<{
  name: IconName;
  className?: string;
}>;

export function Icon({ name, className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
