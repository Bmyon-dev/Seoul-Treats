export const BUSINESS = {
  name: "Seoul Treats NG",
  tagline: "Korean snacks & ramen, delivered around FUTA",
  whatsappNumber: "2348119876051", // international format, no leading 0, no +
  whatsappDisplay: "0811 987 6051",
  supportEmail: "support@seoultreats.com.ng",
  hoursText: "9:00 AM – 6:00 PM, every day (Nigerian time)",
  openHour: 9,
  closeHour: 18,
  deliveryFee: 500,
  currency: "₦",
};

export const DELIVERY_POINTS = [
  "Northgate",
  "Southgate",
  "Westgate",
  "Wesco",
  "Apatapiti Junction",
  "Asude",
  "Adeboye/Awosika Hostel",
  "Adeniyi Hostel",
  "Abiola/Jibowu Hostel",
  "Futascoops",
  "Jadesola Hostel",
  "CMS Hostel",
  "VC Lodge",
];

// Bank details — placeholder until the business owner provides real account info.
export const BANK_DETAILS = {
  accountName: "Seoul Treats NG (placeholder)",
  accountNumber: "0000000000",
  bankName: "Bank name pending",
  note: "Bank details will be updated shortly — please confirm with us on WhatsApp before transferring if in doubt.",
};

export function isStoreOpenNow() {
  const now = new Date();
  // Nigeria is UTC+1 year-round (no DST)
  const utcHour = now.getUTCHours();
  const lagosHour = (utcHour + 1) % 24;
  return lagosHour >= BUSINESS.openHour && lagosHour < BUSINESS.closeHour;
}
