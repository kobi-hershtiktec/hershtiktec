// Shared contact details and CTA labels. One label per intent, used site-wide.
export const PHONE_DISPLAY = "050-5712342";
export const PHONE_TEL = "tel:+972505712342";
export const EMAIL = "kobi@hershtiktec.com";

export const WHATSAPP_URL =
  "https://wa.me/972505712342?text=" +
  encodeURIComponent("שלום קובי, הגעתי מהאתר. יש משהו בעסק שאני רוצה לפתור, אשמח לדבר.");

export const whatsappWith = (text: string) => "https://wa.me/972505712342?text=" + encodeURIComponent(text);

export const CTA_CONTACT = "ספרו לנו מה נתקע";
export const CTA_CONTACT_SHORT = "בואו נתחיל";
export const CTA_AUTOMATION = "בואו נפתור את זה";
export const CTA_WORK = "לתיק העבודות";

export const CATEGORY_NAMES: Record<string, string> = {
  landing: "דף נחיתה",
  corporate: "אתר תדמית",
  "e-commerce": "חנות אונליין",
};

export const EASE = [0.16, 1, 0.3, 1] as const;
