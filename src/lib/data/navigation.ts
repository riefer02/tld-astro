import { socialMedia, contactLink, type LinkItem } from "./social-media";

// Navigation uses social links (excluding Facebook) plus contact
export const navigationItems: LinkItem[] = [
  ...socialMedia.filter((item) => item.label !== "Facebook"),
  contactLink,
];
