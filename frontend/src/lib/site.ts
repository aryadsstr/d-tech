export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://d-tech.works").replace(/\/$/, "");

export const site = {
  name: "D-Tech",
  owner: "Arya Disastra",
  tagline: "Future In Our Hands",
  title: "Arya Disastra | D-Tech — Future In Our Hands",
  description:
    "D-Tech is the digital studio of Arya Disastra — system analyst, fullstack developer and DevOps engineer from Bandung, building scalable web, mobile and cloud products end-to-end.",
  roles: ["System Analyst", "Fullstack Developer", "DevOps Engineer"],
  location: "Bandung, West Java, Indonesia",
  socials: [
    { label: "GitHub", href: "https://github.com/aryadsstr" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aryadsstr" },
    { label: "Instagram", href: "https://instagram.com/ardsstr_" },
  ],
};

export const navItems = [
  { name: "Products", href: "/#products" },
  { name: "Services", href: "/#services" },
  { name: "Work", href: "/#work" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];
