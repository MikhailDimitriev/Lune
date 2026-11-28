export const NAVIGATIONS_LINKS = [
  { to: "/", label: "Home" },
  { to: "/catalog", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/contacts", label: "Contact" },
];

export type NavLink = (typeof NAVIGATIONS_LINKS)[number];

export const STATIC_LINKS = [
  { to: "/about", label: "About us" },
  { to: "/craftsmanship", label: "Craftsmanship" },
  { to: "/contacts", label: "Contact us" },
  { to: "/faq", label: "FAQ" },
];

export const SOCIALS_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com" },
  { name: "Facebook", href: "https://www.facebook.com" },
  { name: "Pinterest", href: "https://www.pinterest.com" },
];
