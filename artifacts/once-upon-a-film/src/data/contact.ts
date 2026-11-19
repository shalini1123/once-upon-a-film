export const STUDIO_EMAIL = "shalinipod@gmail.com";

export function enquiryLink(subject = "Project enquiry — Once Upon a Film", body = "") {
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
