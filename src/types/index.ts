// ─────────────────────────────────────────────
//  Global Types
// ─────────────────────────────────────────────

export type IconName = "home" | "user" | "folder" | "mail" | "moon" | "sun";

export interface NavItem {
  label: string;
  icon: IconName;
  id: string;
}

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  url?: string;
  image?: string;
  highlights?: string[];
  /** Con quién se hizo; su enlace aparece solo si "href" tiene un valor. */
  partner?: { name: string; href: string };
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface PersonalInfo {
  label: string;
  value: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
