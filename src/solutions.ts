import { ImgName } from "./img";

// Content for the "save time" track: automations and custom tools.
// The pain -> result pairs are illustrative examples of what can be built;
// the case studies are real systems we built (clients anonymized).

export const solutionExamples = [
  {
    pain: "המידע מפוזר בין אקסל, וואטסאפ ומחברת?",
    result: "מערכת אחת שכל הצוות עובד עליה, מהנייד ומהמחשב.",
  },
  {
    pain: "העובדים בשטח מדווחים בטלפון?",
    result: "אפליקציה פשוטה לנייד. מדווחים מהשטח, ואתם רואים הכול במקום אחד.",
  },
  {
    pain: "מקלידים הזמנות מוואטסאפ לאקסל?",
    result: "כל הזמנה נרשמת לבד בטבלה, ומקבלים סיכום יומי.",
  },
  {
    pain: "מזינים חשבוניות ביד?",
    result: "מעלים את הקובץ, והמערכת קוראת ומזינה את הנתונים.",
  },
  {
    pain: "שולחים תזכורות ללקוחות מהראש?",
    result: "תזכורות ואישורי הגעה יוצאים אוטומטית, בזמן.",
  },
  {
    pain: "אין בשוק כלי שמתאים לכם בדיוק?",
    result: "בונים אחד שעובד בדיוק כמו שהעסק שלכם עובד.",
  },
];

export interface CaseStudyData {
  path: string;
  img: ImgName;
  imgAlt: string;
  client: string;
  title: string;
  before: string;
  after: string;
  stats: { value: string; label: string }[];
}

export const caseStudy: CaseStudyData = {
  path: "/case-studies/fruit-delivery-system/",
  img: "fruit-dashboard",
  imgAlt: "לוח המחוונים של מערכת תעודות המשלוח (נתוני דוגמה)",
  client: "מגדל פירות טרופיים",
  title: "מערכת תעודות משלוח וניתוח חשבוניות",
  before:
    "כל חודש, עשרות חשבוניות מהמשווקים נבדקו ביד מול תעודות המשלוח, שורה אחרי שורה, כדי לדעת כמה שולם על כל משלוח.",
  after:
    "מזינים תעודת משלוח בטופס פשוט, מעלים את חשבוניות ה-PDF, והמערכת מתאימה כל שורה לתעודה, מחשבת עמלות ומעדכנת את הגיליון בגוגל.",
  stats: [
    { value: "30", label: "חשבוניות נקראות ומותאמות בכ-4 שניות" },
    { value: "146", label: "שורות בחשבונית אחת, התאמה מדויקת עד האגורה" },
    { value: "0 ₪", label: "עלות חודשית. הנתונים נשארים בגוגל שיטס של הלקוח" },
  ],
};

export const maintenanceStudy: CaseStudyData = {
  path: "/case-studies/maintenance-system/",
  img: "maintenance-dashboard",
  imgAlt: "הדמיה של מסך הבית במערכת האחזקה: בקשות פתוחות, תקציב ובקשות שמחכות לאישור",
  client: "ארגון שעובד עם חברת אחזקה חיצונית",
  title: "מערכת לניהול אחזקה, מהתקלה ועד התשלום",
  before:
    "כל תקלה עוברת בין הרבה ידיים: מי שמדווח, מי שמאשר, חברת האחזקה ומי שאחראי על התקציב. בלי מערכת, קל לאבד בקשה בדרך.",
  after:
    "פותחים בקשה מהנייד עם תמונות, וכל שלב עובר לבד לאדם הבא עם התראה. הצעת המחיר, האישור והחשבון נשמרים באותו מקום.",
  stats: [
    { value: "6", label: "שלבים ברורים, מהדיווח ועד הסגירה" },
    { value: "5", label: "תפקידים, וכל אחד רואה רק את מה שנוגע לו" },
    { value: "1", label: "מקום אחד לבקשות, להצעות מחיר ולתקציב" },
  ],
};

export const solutionsWhatsappText = "שלום קובי, הגעתי מהאתר. יש לי משהו בעסק שגוזל הרבה זמן ואשמח לשמוע אם אפשר לפתור אותו.";
