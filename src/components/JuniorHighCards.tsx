import React from 'react';
import { HubGroups, HubGroup, pageItem } from './HubGroups';
import { 
  ArrowRight, 
  Footprints, 
  TrendingUp, 
  Award, 
  Cpu, 
  Target, 
  Trophy, 
  Sparkles, 
  HeartHandshake, 
  Heart, 
  Users, 
  Compass,
  BookOpen,
  Film
} from 'lucide-react';

interface JuniorHighCardsProps {
  onNavigateToPage: (url: string) => void;
}

export const JuniorHighCards: React.FC<JuniorHighCardsProps> = ({ onNavigateToPage }) => {
  const allJuniorItems = [
    {
      title: "חודש הסובלנות בשכבת ח': 'דיאלוג בחשכה' ו'הזמנה לשקט'",
      subtitle: "ביקור חווייתי וערכי במוזיאון הילדים בחולון",
      desc: "התנסות מעצימה בעולמם של אנשים עם מוגבלות ראייה ושמיעה לפיתוח אמפתיה, כבוד הדדי והבנת האחר.",
      icon: HeartHandshake,
      badge: "פעילות חדשה בשכבה ח׳ 🌟",
      badgeColor: "bg-teal-500/15 text-teal-300 border-teal-500/30",
      accentBorder: "hover:border-teal-400/60",
      iconBg: "bg-teal-500/15 text-teal-400",
      textColor: "group-hover:text-teal-300",
      image: "/assets/aistudio/______2_e99611a7.jpeg",
      url: "course/junior/grade-8-tolerance-month-children-museum"
    },
    {
      title: "סדנת תקשורת בינאישית ומנהיגות בשכבת ט'",
      subtitle: "חיזוק האקלים הבית-ספרי בהובלת 'מן אנד מיינד'",
      desc: "מתודיקה מעשית מעולם התיאטרון והאימפרוביזציה: הקשבה פעילה, שפת גוף ותרבות דיון, יישוב קונפליקטים ומנהיגות חברתית.",
      icon: HeartHandshake,
      badge: "פעילות חדשה בשכבה ט׳ 🌟",
      badgeColor: "bg-purple-500/15 text-purple-300 border-purple-500/30",
      accentBorder: "hover:border-purple-400/60",
      iconBg: "bg-purple-500/15 text-purple-400",
      textColor: "group-hover:text-purple-300",
      image: "/assets/aistudio/2_a7007af7.jpeg",
      url: "course/junior/grade-9-interpersonal-communication-workshop"
    },
    {
      title: "יום הזיכרון ליצחק רבין ז\"ל",
      subtitle: "מילים, יוזמות ותקווה בפעולה",
      desc: "טקס בית-ספרי, כרזות סובלנות ב-AI (ז'), ציר זמן היסטורי וענן מילים (ח'), ויוזמות מנהיגות לתמיכה בלוחמים ובמשפחות המילואים (ט').",
      icon: Heart,
      badge: "פעילות שיא חדשה 🌟",
      badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      accentBorder: "hover:border-amber-400/60",
      iconBg: "bg-amber-500/15 text-amber-400",
      textColor: "group-hover:text-amber-300",
      url: "course/junior/rabin-memorial-ceremony"
    },
    {
      title: "שכבת ז': הצעד הראשון בדרך החדשה",
      subtitle: "שנת המעבר, ההסתגלות וההשתלבות",
      desc: "קליטה וגיבוש, הסתגלות למסגרת השש-שנתית, תכנית 'גשר לעתיד' ומבוא מעשי ל-STEM.",
      icon: Footprints,
      badge: "שכבה ז'",
      badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      accentBorder: "hover:border-emerald-400/60",
      iconBg: "bg-emerald-500/15 text-emerald-400",
      textColor: "group-hover:text-emerald-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%a9%d7%9b%d7%91%d7%aa-%d7%96-%d7%94%d7%a6%d7%a2%d7%93-%d7%94%d7%a8%d7%90%d7%a9%d7%95%d7%9f-%d7%91%d7%93%d7%a8%d7%9a-%d7%94%d7%97%d7%93%d7%a9%d7%94/"
    },
    {
      title: "שכבת ח': צמיחה והעמקה - מגלים את הכוחות שבכם",
      subtitle: "העמקה לימודית, חקר ומנהיגות צעירה",
      desc: "גילוי כוחות אישיים, פיתוח מיומנויות חקר, תכנית 'אקו-ארנס' ועשייה חברתית מובילה.",
      icon: TrendingUp,
      badge: "שכבה ח'",
      badgeColor: "bg-teal-500/15 text-teal-300 border-teal-500/30",
      accentBorder: "hover:border-teal-400/60",
      iconBg: "bg-teal-500/15 text-teal-400",
      textColor: "group-hover:text-teal-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%a9%d7%9b%d7%91%d7%aa-%d7%97-%d7%a6%d7%9e%d7%99%d7%97%d7%94-%d7%95%d7%94%d7%a2%d7%9e%d7%a7%d7%94-%d7%9e%d7%92%d7%9c%d7%99%d7%9d-%d7%90%d7%aa-%d7%94%d7%9b%d7%95%d7%97%d7%95%d7%aa-%d7%a9/"
    },
    {
      title: "שכבת ט': בחירות, עצמאות ואחריות",
      subtitle: "סיום חט\"ב והיערכות לחטיבה העליונה",
      desc: "היערכות למעבר לתיכון, בחירת מגמות לימוד, עבודת שורשים וטקס סיום חגיגי של חטיבת הביניים.",
      icon: Award,
      badge: "שכבה ט'",
      badgeColor: "bg-blue-500/15 text-blue-300 border-blue-500/30",
      accentBorder: "hover:border-blue-400/60",
      iconBg: "bg-blue-500/15 text-blue-400",
      textColor: "group-hover:text-blue-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%a9%d7%9b%d7%91%d7%aa-%d7%98-%d7%91%d7%97%d7%99%d7%a8%d7%95%d7%aa-%d7%a2%d7%a6%d7%9e%d7%90%d7%95%d7%aa-%d7%95%d7%90%d7%97%d7%a8%d7%99%d7%95%d7%aa/"
    },
    {
      title: "הכיתה המדעית",
      subtitle: "מרחב לחדשנות, חקר ומצוינות מדעית",
      desc: "תכנית עמ\"ט (מדעית-טכנולוגית): פיזיקה יישומית, ביולוגיה, תכנות ומעבדות חדשניות.",
      icon: Cpu,
      badge: "עמ\"ט ו-STEM",
      badgeColor: "bg-sky-500/15 text-sky-300 border-sky-500/30",
      accentBorder: "hover:border-sky-400/60",
      iconBg: "bg-sky-500/15 text-sky-400",
      textColor: "group-hover:text-sky-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%9b%d7%99%d7%aa%d7%94-%d7%9e%d7%93%d7%a2%d7%99%d7%aa/"
    },
    {
      title: "כיתה אולימפית",
      subtitle: "מצוינות מתמטית ומדעית מואצת",
      desc: "טיפוח דור המדענים הבא: פתרון בעיות מורכבות, חשיבה אקדמית והכנה לאולימפיאדות.",
      icon: Target,
      badge: "מצוינות על",
      badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      accentBorder: "hover:border-amber-400/60",
      iconBg: "bg-amber-500/15 text-amber-400",
      textColor: "group-hover:text-amber-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%9b%d7%99%d7%aa%d7%94-%d7%90%d7%95%d7%9c%d7%99%d7%9e%d7%a4%d7%99%d7%aa/"
    },
    {
      title: "אקדמיית הכדורסל",
      subtitle: "מצוינות ספורטיבית, אתלטיקה וערכים",
      desc: "אימוני כדורסל ברמה מקצועית, מעטפת אתלטיקה וכושר, תזונת ספורט וליווי אישי מקיף.",
      icon: Trophy,
      badge: "ספורט והישגיות",
      badgeColor: "bg-orange-500/15 text-orange-300 border-orange-500/30",
      accentBorder: "hover:border-orange-400/60",
      iconBg: "bg-orange-500/15 text-orange-400",
      textColor: "group-hover:text-orange-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%90%d7%a7%d7%93%d7%9e%d7%99%d7%99%d7%aa-%d7%94%d7%9b%d7%93%d7%95%d7%a8%d7%a1%d7%9c/"
    },
    {
      title: "שישי אישי ומרכז הלמידה",
      subtitle: "הייחודיות של ארנס: מרחב תמיכה והעצמה",
      desc: "תגבורים ממוקדים בקבוצות קטנות, מרחב פיתוח פרויקטים אישיים והעצמה לימודית ורגשית.",
      icon: Sparkles,
      badge: "העצמה אישית",
      badgeColor: "bg-purple-500/15 text-purple-300 border-purple-500/30",
      accentBorder: "hover:border-purple-400/60",
      iconBg: "bg-purple-500/15 text-purple-400",
      textColor: "group-hover:text-purple-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%a9%d7%99%d7%a9%d7%99-%d7%90%d7%99%d7%a9%d7%99/%d7%94%d7%99%d7%99%d7%97%d7%95%d7%93%d7%99%d7%95%d7%aa-%d7%a9%d7%9c-%d7%90%d7%a8%d7%a0%d7%a1/"
    },
    {
      title: "תוכנית המנטורינג",
      subtitle: "קשר אישי וקבוע עם איש צוות",
      desc: "מפגש שבועי בקבוצות קטנות עם מנטור קבוע מצוות בית הספר, לתלמידי שכבת ז׳.",
      icon: HeartHandshake,
      badge: "מנהיגות וחדשנות",
      badgeColor: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
      accentBorder: "hover:border-indigo-400/60",
      iconBg: "bg-indigo-500/15 text-indigo-400",
      textColor: "group-hover:text-indigo-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%a4%d7%a8%d7%95%d7%99%d7%a7%d7%98-%d7%94%d7%9e%d7%a0%d7%98%d7%95%d7%a8%d7%99%d7%a0%d7%92/"
    },
    {
      title: "חינוך חברתי וערכי חט\"ב",
      subtitle: "חוויות, טקסים, גיבוש והעצמה ערכית",
      desc: "פעילויות גיבוש, מועצת תלמידים פעילה, אירועי שיא, טקסים חגיגיים והפסקות פעילות.",
      icon: Heart,
      badge: "הווי וקהילה",
      badgeColor: "bg-rose-500/15 text-rose-300 border-rose-500/30",
      accentBorder: "hover:border-rose-400/60",
      iconBg: "bg-rose-500/15 text-rose-400",
      textColor: "group-hover:text-rose-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%97%d7%99%d7%a0%d7%95%d7%9a-%d7%97%d7%91%d7%a8%d7%aa%d7%99-%d7%97%d7%98%d7%91/"
    },
    {
      title: "מעורבות חברתית",
      subtitle: "נתינה, התנדבות ומחויבות לקהילה",
      desc: "תרומה לקהילת פתח תקווה, סיוע לימודי, קיימות ירוקה ושותפויות קהילתיות מחממות לב.",
      icon: HeartHandshake,
      badge: "ערכים ונתינה",
      badgeColor: "bg-pink-500/15 text-pink-300 border-pink-500/30",
      accentBorder: "hover:border-pink-400/60",
      iconBg: "bg-pink-500/15 text-pink-400",
      textColor: "group-hover:text-pink-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%9e%d7%a2%d7%95%d7%a8%d7%91%d7%95%d7%aa-%d7%97%d7%91%d7%a8%d7%aa%d7%99-%d7%97%d7%91%d7%a8%d7%aa%d7%99%d7%aa-2/"
    },
    {
      title: "המסעאו\"ת",
      subtitle: "למידה רב-תחומית פורצת דרך ומיומנויות",
      desc: "מסעות חקר, סיורים בשטח ופרויקטים המשלבים מדעים, היסטוריה, ספרות ומיומנויות המאה ה-21.",
      icon: Compass,
      badge: "חקר ומסעות",
      badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      accentBorder: "hover:border-emerald-400/60",
      iconBg: "bg-emerald-500/15 text-emerald-400",
      textColor: "group-hover:text-emerald-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%9e%d7%a1%d7%a2%d7%90%d7%95%d7%aa-2/"
    },
    {
      title: "עבודות קיץ לעולים לכיתות ח-ט",
      subtitle: "משימות מעבר, חקר ותרגול לימי הקיץ",
      desc: "חוברות תרגול במתמטיקה, אנגלית ומדעים לשמירה על רצף הלמידה והיערכות מיטבית לשנה הבאה.",
      icon: BookOpen,
      badge: "למידה ותרגול",
      badgeColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
      accentBorder: "hover:border-cyan-400/60",
      iconBg: "bg-cyan-500/15 text-cyan-400",
      textColor: "group-hover:text-cyan-300",
      url: "course/%d7%97%d7%98%d7%91/%d7%a2%d7%91%d7%95%d7%93%d7%95%d7%aa-%d7%a7%d7%99%d7%a5-%d7%9c%d7%a2%d7%95%d7%9c%d7%99%d7%9d-%d7%9c%d7%9b%d7%99%d7%aa%d7%95%d7%aa-%d7%97-%d7%98/"
    }
  ];

  const byTitle = (start: string) => allJuniorItems.find((it: any) => it.title.startsWith(start));
  const mergedEngagement: any = byTitle('מעורבות חברתית');
  if (mergedEngagement) {
    mergedEngagement.title = 'מעורבות חברתית והתנדבות בחטיבה';
  }

  const groups: HubGroup[] = [
    {
      title: 'שכבות ז׳, ח׳, ט׳',
      items: [byTitle("שכבת ז'"), byTitle("שכבת ח'"), byTitle("שכבת ט'")] as any
    },
    {
      title: 'חינוך חברתי וערכי בחטיבה',
      items: [
        byTitle('חינוך חברתי וערכי חט'),
        mergedEngagement,
        pageItem('course/junior/student-council', 'מועצת תלמידים', 'cyan', Users),
        pageItem('course/junior/oct7-memorial-day', "שכבות ז'-ט'", 'rose', Heart),
        pageItem('course/junior/alifut-bedaka',"שכבת ז'", 'emerald', Users),
        pageItem('course/junior/dubonei-hachlama', "שכבת ח'", 'pink', HeartHandshake),
        pageItem('course/junior/life-and-death-tongue', "שכבת ח'", 'indigo', Heart),
        pageItem('course/junior/running-for-life', 'קבוצת הכדורעף', 'cyan', Users),
        pageItem('course/junior/dorot-nifgashim', "שכבות ח'-ט'", 'pink', HeartHandshake),
        pageItem('course/junior/me-rayon-la-asiya', "שכבת ט'", 'emerald', Sparkles),
        pageItem('course/junior/or-shel-hibur', "שכבת ט'", 'amber', Heart),
        pageItem('course/junior/or-unetina-hanukkah', 'מועצת התלמידים', 'amber', Heart),
        byTitle('חודש הסובלנות'),
        byTitle('סדנת תקשורת'),
        byTitle('יום הזיכרון ליצחק')
      ] as any
    },
    {
      title: 'מסלולים ופרויקטים ייחודיים',
      items: [
        byTitle('הכיתה המדעית'),
        byTitle('כיתה אולימפית'),
        byTitle('אקדמיית הכדורסל'),
        byTitle('שישי אישי'),
        byTitle('תוכנית המנטורינג'),
        pageItem('course/junior/program-720', 'למידה מותאמת אישית', 'cyan', Sparkles),
        byTitle('המסעאו')
      ] as any
    },
    {
      title: 'מסלולי העשרה',
      items: [
        pageItem('course/junior/track-cinema', 'קולנוע', 'violet', Film),
        pageItem('course/junior/track-performing-arts', 'אמנויות הבמה', 'pink', Sparkles),
        pageItem('course/junior/track-shavit', 'מדעים', 'emerald', Sparkles),
        pageItem('course/junior/track-chess', 'שחמט', 'indigo', Award),
        pageItem('course/junior/track-codeverse', 'תכנות', 'cyan', BookOpen),
        pageItem('course/junior/track-robotics', 'רובוטיקה', 'cyan', Sparkles),
        pageItem('course/junior/track-business', 'כלכלה', 'amber', BookOpen),
        pageItem('course/junior/track-media', 'תקשורת', 'rose', Film),
        pageItem('course/junior/track-ambassadors', 'דיבייט', 'indigo', Users),
        pageItem('course/junior/track-law', 'משפטים', 'amber', Award),
        pageItem('course/junior/track-art', 'אומנות', 'pink', Heart),
        pageItem('course/junior/track-next-engineers', 'הנדסה', 'emerald', Sparkles),
        pageItem('course/junior/track-sports-club', 'ספורט', 'rose', Award)
      ] as any
    },
    {
      title: 'אני מאמין: הנהלת החטיבה',
      items: [
        pageItem('course/junior/credo-nadav-goren', 'סגן מנהל', 'indigo', Heart),
        pageItem('course/junior/credo-liron-cohen', 'פדגוגיה', 'emerald', Heart),
        pageItem('course/junior/credo-elinor-perl', 'חינוך חברתי', 'rose', Heart)
      ] as any
    },
    {
      title: 'ייעוץ ורווחת התלמיד',
      items: [
        pageItem('course/%d7%99%d7%a2%d7%95%d7%a5/', 'ייעוץ', 'emerald', Heart),
        pageItem('course/counseling/grade-7', "שכבה ז'", 'emerald', Heart),
        pageItem('course/counseling/grade-8', "שכבה ח'", 'emerald', Heart),
        pageItem('course/counseling/grade-9', "שכבה ט'", 'emerald', Heart)
      ] as any
    },
    {
      title: 'מידע ושירותים',
      items: [
        pageItem('course/%d7%93%d7%91%d7%a8-%d7%9e%d7%a0%d7%94%d7%9c-%d7%97%d7%98%d7%91%d7%aa-%d7%94%d7%a0%d7%a2%d7%95%d7%a8%d7%99%d7%9d/', 'דבר המנהל', 'indigo', Award),
        pageItem('course/payments-junior', 'להורים', 'violet', BookOpen),
        byTitle('עבודות קיץ')
      ] as any
    }
  ];

  return <HubGroups groups={groups} onNavigateToPage={onNavigateToPage} />;
};
