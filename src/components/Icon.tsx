// One small authored icon set: 16px grid, 1.75 stroke, round joins.
const paths = {
  arrowRight: 'M3 8h9M8.5 4.5 12 8l-3.5 3.5',
  arrowLeft: 'M13 8H4M7.5 4.5 4 8l3.5 3.5',
  arrowDown: 'M8 3v9M4.5 8.5 8 12l3.5-3.5',
  arrowUp: 'M8 13V4M4.5 7.5 8 4l3.5 3.5',
  copy: 'M5.5 5.5V3h7.5v7.5h-2.5M3 5.5h7.5V13H3z',
  check: 'M3.5 8.5 6.5 11.5 12.5 5',
  mail: 'M2.5 4h11v8h-11zM2.5 4.5 8 9l5.5-4.5',
  external: 'M6 3.5h6.5V10M12.5 3.5 4 12',
  download: 'M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10',
} as const;

export type IconName = keyof typeof paths;

export default function Icon({
  name,
  size = 16,
}: {
  name: IconName;
  size?: number;
}) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
