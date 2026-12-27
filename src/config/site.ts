export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  name: "Jacob Whitworth",
  title: "Jacob Whitworth — Senior Forward Deployed Engineer",
  description:
    "I\u2019m a Senior Forward Deployed Engineer building AI, software, and data systems to digitise the London Insurance Market.",
  location: "Based in London, UK.",
  copyright: "\u00A9 2026 Jacob Whitworth",
} as const;

export const CODING_LINK: NavItem = {
  label: "Coding & AI",
  href: "/coding",
};

export const ART_LINK: NavItem = {
  label: "Art",
  href: "/art",
};

export const GITHUB_LINK: NavItem = {
  label: "GitHub",
  href: "https://github.com/jacobwhitworth",
  external: true,
};

export const LINKEDIN_LINK: NavItem = {
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/jacobwhitworth/",
  external: true,
};

export const NAV_INTERNAL: readonly NavItem[] = [CODING_LINK, ART_LINK];
export const NAV_EXTERNAL: readonly NavItem[] = [GITHUB_LINK, LINKEDIN_LINK];
export const NAV_ITEMS: readonly NavItem[] = [...NAV_INTERNAL, ...NAV_EXTERNAL];
export const HERO_ACTIONS: readonly NavItem[] = [CODING_LINK, LINKEDIN_LINK];
