export const brandConfig = {
  name: {
    en: "Post & Toast",
    ar: "بوست آند توست",
  },
  shortName: "P&T",
  tagline: {
    en: "We match you with real creators, not influencers · Cairo, Egypt",
    ar: "نربط علامتك بصناع محتوى حقيقيين وليس مجرد مؤثرين · القاهرة، مصر",
  },
  domain: "postandtoast.com",
  email: "hello@postandtoast.com",
  phone: "+20 100 000 0000",
  whatsappNumber: "201000000000",
  bookingUrl: "https://forms.gle/dgf1aZSTdnwHLuBB9",
  colors: {
    primary: "#FF0E0E",
    primaryHover: "#E00A0A",
    black: "#000000",
    charcoal: "#1D1D1D",
    white: "#FFFFFF",
    mutedSurface: "#F3F4F6",
    stripBg: "#FBFBFB",
  },
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/postandtoast.ugc", icon: "instagram" as const },
    { name: "TikTok", href: "https://tiktok.com", icon: "tiktok" as const },
    { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" as const },
    { name: "Facebook", href: "https://facebook.com", icon: "facebook" as const },
  ],
} as const;
