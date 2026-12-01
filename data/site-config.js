export const siteConfig = {
  name: "KamTech",
  description:
    "KamTech builds modern software, web applications, business systems and digital technology solutions for organizations and businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "kamtech@gmail.com",
  phone: "",
  whatsapp: "+255 775 794 221",
  address: "",
  logo: "/images/kamtech-logo.jpeg",
  copyrightYear: 2026,
  social: {
    github: "",
    linkedin: "",
    instagram: "",
    facebook: "",
  },
  statistics: [
    { value: "—", label: "Projects delivered" },
    { value: "—", label: "Client partners" },
    { value: "—", label: "Years of practice" },
    { value: "—", label: "Support options" },
  ],
};

export function getWhatsAppUrl(message = "") {
  const phoneNumber = siteConfig.whatsapp.replace(/\D/g, "");
  const messageQuery = message ? `?text=${encodeURIComponent(message)}` : "";

  return `https://wa.me/${phoneNumber}${messageQuery}`;
}
