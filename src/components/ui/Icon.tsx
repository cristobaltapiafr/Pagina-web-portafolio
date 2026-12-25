import type { IconName } from "@/types";

const PATHS: Record<IconName, string> = {
  home:   "M4 11.5 12 5l8 6.5M6.5 10v9h11v-9",
  user:   "M12 12a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5ZM5 19.5c.8-3.2 3.500-4.750 7-4.750s6.200 1.550 7 4.750",
  folder: "M4 7.500V18.500h16V8.500h-8l-2-2.500H4v1.500Z",
  mail:   "M4 6.500h16v11H4v-11Zm.5.500L12 13l7.500-6",
  moon:   "M19 14.500A7.500 7.500 0 0 1 9.500 5a7.500 7.500 0 1 0 9.500 9.500Z",
  sun:    "M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM12 3.500v2M12 18.500v2M3.500 12h2M18.500 12h2M6 6l1.400 1.400M16.600 16.600 18 18M18 6l-1.400 1.400M7.400 16.600 6 18",
};

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
