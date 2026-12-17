export const SOCIAL_LINKS = {
  linkedin: {
    href: "https://www.linkedin.com/in/mohammed-al-adeeb/",
    label: "LinkedIn",
    handle: "/in/mohammed-al-adeeb",
  },
  github: {
    href: "https://github.com/sarecomohammed",
    label: "GitHub",
    handle: "/sarecomohammed",
  },
  twitter: {
    href: "https://twitter.com/maladeeb",
    label: "Twitter",
    handle: "@maladeeb",
  },
  email: {
    href: "mailto:hello@mohammedaladeeb.com",
    label: "Email",
    handle: "hello@mohammedaladeeb.com",
  },
} as const;

export const SAME_AS = [
  SOCIAL_LINKS.linkedin.href,
  SOCIAL_LINKS.github.href,
  SOCIAL_LINKS.twitter.href,
] as const;
