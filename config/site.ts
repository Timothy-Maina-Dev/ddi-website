/** Everything institute-wide that the client may change. Anything null shows a "to be supplied" slot. */
type Contact = {
  email: string | null;
  phone: string | null;
  address: string | null;
  socials: { name: string; href: string }[];
};

const contact: Contact = {
  email: null,
  phone: null,
  address: null,
  socials: [],
};

export const site = {
  name: "Deep Democracy Institute Kenya",
  shortName: "DDI Kenya",
  slogan: "Every Voice Matters.",
  strapline: "Creating spaces for dialogue, understanding and transformation.",
  description:
    "Deep Democracy Institute Kenya promotes inclusive participation, collective learning and transformation by creating spaces where different voices, perspectives and experiences can be heard.",
  contact,
};

/** Order and wording follow section 10 of the layout plan. */
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/diplomates", label: "Our Diplomates" },
  { href: "/board", label: "Board of Directors" },
  { href: "/projects", label: "Our Projects" },
  { href: "/services", label: "Services" },
  { href: "/news", label: "News & Events" },
  { href: "/resources", label: "Resources" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Recommended in section 9 of the plan but not in its main menu, so they live in the footer. */
export const footerNav = [
  { href: "/partnerships", label: "Partnerships" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/support", label: "Donate / Support" },
  { href: "/privacy", label: "Privacy Notice" },
] as const;
