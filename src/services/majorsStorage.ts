import { SchoolMajor } from '../types';
import { db } from './firebase';
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot 
} from 'firebase/firestore';

const MAJORS_STORAGE_KEY = 'arens_school_majors_v3';

export const DEFAULT_MAJORS: SchoolMajor[] = [
  {
    id: 'major-software-eng',
    title: 'מדעי המחשב והנדסת תוכנה',
    division: 'high_school',
    shortDescription: 'תכנות מונחה עצמים, אלגוריתמיקה מתקדמת, מבני נתונים, פרויקטי גמר וסייבר.',
    fullDescription: 'מגמת הנדסת תוכנה ברמה מוגברת (5-10 יח"ל) מכשירה תלמידים בפיתוח מערכות תוכנה מורכבות, תכנות ב-Java/Python/C#, מבני נתונים, אלגוריתמיקה ופרויקטי גמר מעשיים.',
    icon: 'Code',
    highlights: [
      'תכנות מונחה עצמים ואלגוריתמיקה ברמה גבוהה',
      'מבני נתונים, מודלים חישוביים ומערכות מורכבות',
      'פרויקט גמר הנדסי ויישומי'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'גיא ציזנר',
    coordinatorName: 'גיא ציזנר',
    coordinatorContact: 'ciznerguy@taded.org.il',
    hoursPerWeek: '5-10 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-chemistry',
    title: 'כימיה',
    division: 'high_school',
    shortDescription: 'חקר מבנה החומר, תגובות כימיות, מעבדות מתקדמות, ננו-טכנולוגיה ותרופות.',
    fullDescription: 'מגמת כימיה מציעה לימוד מעמיק של מבנה האטום והקשר הכימי, אנרגיה, שיווי משקל, כימיה אורגנית, מעבדות חקר מתקדמות וקשר לתעשיית ההייטק והביוטק.',
    icon: 'FlaskConical',
    highlights: [
      'מעבדת חקר מעשית וניסויים אינטראקטיביים',
      'הבנת מבנה החומר ותהליכים כימיים מורכבים',
      'חיבור לתעשיית התרופות, הננו-טכנולוגיה והאנרגיה'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'נירית גרובר',
    coordinatorName: 'נירית גרובר',
    coordinatorContact: 'niritrdt@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-biology',
    title: 'ביולוגיה',
    division: 'high_school',
    shortDescription: 'חקר מערכות החיים, גנטיקה, אקולוגיה, פיזיולוגיה של האדם וביוטכנולוגיה.',
    fullDescription: 'מגמת ביולוגיה – לגלות את סוד החיים, להבין את המחר\nלימודי הביולוגיה מעוררים סקרנות אמיתית ומזמינים אתכם להתבונן לעומק במערכות שמחזיקות את העולם שלנו. זוהי מגמה מדעית-ריאלית בהיקף של 5 יחידות לימוד, שמחברת בין התא המיקרוסקופי לבין שאלות אקטואליות ורפואיות שמעצבות את העתיד – מביוטכנולוגיה והנדסה גנטית ועד רפואה מותאמת אישית.',
    sections: [
      {
        title: 'חוויית למידה שיוצאת מהכיתה',
        text: 'המגמה בנויה כך שתחוו מדע כפי שהוא באמת – לא רק על דפי המחברת:',
        list: [
          'מעבדות ועבודת חקר: ביצוע ניסויים, הכנה לבגרות במעבדה, קריאת מאמרים מדעיים ועבודת ביוחקר הכוללת מחקר במכון מחקר וסיור אקולוגי בטבע.',
          'אקדמיה ושטח: סיורים באוניברסיטאות ובמכוני מחקר, הרצאות של חוקרים בכירים ויציאות לשטח – כולל מפגש בלתי נשכח עם שונית האלמוגים באילת.',
          'נקודות זכות אקדמיות: במסגרת המגמה תלמדו קורס של האוניברסיטה העברית ותיגשו למבחן באוניברסיטה, המקנה 2 נקודות זכות בהשכלה כללית לכל תואר בעתיד.'
        ]
      },
      {
        title: 'מקומכם איתנו',
        text: 'אם יש בכם סקרנות, התמדה, יכולת חשיבה גבוהה ורצון להבין איך החיים עובדים – מקומכם איתנו.'
      },
      {
        title: 'תנאי קבלה',
        list: [
          'הישגים: ממוצע ציונים כללי 85 ומעלה, וציון במדע וטכנולוגיה 80 ומעלה.',
          'מתמטיקה: מתאים לתלמידי מתמטיקה בהיקף 4 או 5 יחידות לימוד.'
        ]
      }
    ],
    icon: 'Dna',
    highlights: [
      'ביולוגיה של האדם, התא והתורשה (גנטיקה)',
      'מעבדות חקר ביולוגיות וסיורי שדה אקולוגיים',
      'עבודת ביוחקר אישית יישומית'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'גיל דוידוביץ\'',
    coordinatorName: 'גיל דוידוביץ\'',
    coordinatorContact: 'gil.davidovitz@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-pe',
    title: 'חנ"ג',
    division: 'high_school',
    shortDescription: 'חינוך גופני מוגבר, פיזיולוגיה של המאמץ, אנטומיה, תזונת ספורט ומנהיגות.',
    fullDescription: 'מגמת חינוך גופני (חנ"ג מוגבר) משלבת ידע עיוני מעמיק באנטומיה, פיזיולוגיה ופסיכולוגיה של הספורט, יחד עם אימונים מעשיים, מיומנויות הדרכה והובלת אורח חיים ספורטיבי.',
    icon: 'Trophy',
    highlights: [
      'אנטומיה, פיזיולוגיה של המאמץ ותורת האימון',
      'התנסות בענפי ספורט מגוונים ואימוני כושר מתקדמים',
      'הסמכה והדרכה בתחום הספורט והבריאות'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'תומר נעמן',
    coordinatorName: 'תומר נעמן',
    coordinatorContact: 'tomertna19922@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-physics',
    title: 'פיזיקה',
    division: 'high_school',
    shortDescription: 'מכניקה, אלקטרומגנטיות, קרינה וחומר, אופטיקה ופיזיקה מודרנית.',
    fullDescription: 'מגמת הפיזיקה מקנה ידע מדעי מעמיק בחוקי הטבע, ניסויי מעבדה מתקדמים, פיתוח חשיבה אנליטית וכמותית, ומבוא לתחומי הנדסה ומדעים מדויקים.',
    icon: 'Atom',
    highlights: [
      'מכניקה, חשמל ומגנטיות ברמה מוגברת',
      'מעבדות חקר וניסויים מעשיים',
      'פיזיקה מודרנית, קרינה וחומר'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'תומר ברגהאוס',
    coordinatorName: 'תומר ברגהאוס',
    coordinatorContact: 't.berghaus@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: true,
    pdfFiles: [
      {
        name: "מחוון והנחיות לכתיבת דו״ח ניסוי בפיזיקה",
        url: "/assets/aistudio/________________________8ecb146a.pdf",
        category: "מחוון והנחיות",
        description: "מבנה תקני לדו״ח מעבדה בפיזיקה: מטרות, תיאוריה, ביצוע, ריכוז תוצאות, עיבוד גרפי, דיון והערכת שגיאות",
        size: "120 KB"
      },
      {
        name: "פעילות היכרות עם רשם זמן ותרשים עקבות",
        url: "/assets/aistudio/____________________________304dce3f.pdf",
        category: "מכניקה וקינמטיקה",
        description: "הכרת אופן הפעולה של רשם זמן (Ticker Timer), תרשים עקבות, חישוב מהירות רגעית, שרטוט גרפים ורפלקציה",
        size: "340 KB"
      },
      {
        name: "פעילות ניסויית: אופי התנועה של גוף נופל ומדידת תאוצת g",
        url: "/assets/aistudio/_______________________03.2026__2__17486bbd.pdf",
        category: "מכניקה וקינמטיקה",
        description: "חקירת נפילת משקולות ברשם זמן, דיאגרמות פיזור מקום-זמן ומהירות-זמן, חישוב תאוצת הנפילה והשוואה לנפילה חופשית",
        size: "380 KB"
      },
      {
        name: "ניסוי: עצם ודמותו הנוצרת על ידי מראה מישורית",
        url: "/assets/aistudio/_________________________b3d6dba9.pdf",
        category: "אופטיקה גיאומטרית",
        description: "חוק ההחזרה, איתור דמות באמצעות לוח זכוכית ונרות, איתור דמות באמצעות כוונות וסיכות, וחקירת שדה הראייה",
        size: "590 KB"
      },
      {
        name: "ניסוי: התפשטות אור באוויר ופרספקס (חוק סנל והחזרה גמורה)",
        url: "/assets/aistudio/_________-_______-______dbc66f9e.pdf",
        category: "אופטיקה גיאומטרית",
        description: "שבירת אור, הוכחת חוק סנל n1 sinα1 = n2 sinα2, מקדם שבירה, זווית קריטית, החזרה גמורה וסיבים אופטיים",
        size: "720 KB"
      },
      {
        name: "ניסוי 9: עצם ודמותו בעדשה מרכזת (דו״ח הכנה, ניסוי ושאלות בגרות)",
        url: "/assets/aistudio/_________________0e8b5318.pdf",
        category: "אופטיקה גיאומטרית",
        description: "אימות הקשר 1/u + 1/v = 1/f, מרחק מוקד, דמות ממשית מול מדומה, מהלך 3 הקרניים המיוחדות ושאלות העמקה לבגרות",
        size: "680 KB"
      },
      {
        name: "ניסוי: גלוונומטר טנגנטי ומדידת השדה המגנטי של כדור הארץ",
        url: "/assets/aistudio/______________________________abb0bc4f.pdf",
        category: "חשמל ומגנטיות",
        description: "חקירת שדה מגנטי במרכז סליל דק B = μ0 N I / 2R, מציאת הרכיב האופקי של השדה המגנטי של כדור הארץ (Be) וסופרפוזיציה",
        size: "450 KB"
      }
    ]
  },
  {
    id: 'major-data-analyst',
    title: 'מידע ונתונים',
    division: 'high_school',
    shortDescription: 'מגמת מידע ונתונים (דאטה אנליסט), ניתוח נתונים מתקדם, סטטיסטיקה יישומית ובינה מלאכותית.',
    fullDescription: 'מגמת מידע ונתונים (דאטה אנליסט) מקנה כלים מעשיים ומתקדמים לעבודה עם מאגרי נתונים, עיבוד וניתוח מידע, מודלים סטטיסטיים, הדמיות נתונים ואלגוריתמים לקבלת החלטות.',
    icon: 'Database',
    highlights: [
      'איסוף, עיבוד וניתוח מאגרי נתונים (Big Data)',
      'סטטיסטיקה יישומית והדמיות נתונים מתקדמות',
      'שימוש בכלים טכנולוגיים מובילים בתעשייה'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'אילת דניאל (ליפסקי) ומשה מנשה',
    coordinatorName: 'אילת דניאל (ליפסקי) ומשה מנשה',
    coordinatorContact: 'ayelet.daniel@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-business-econ',
    title: 'מנהל וכלכלה',
    division: 'high_school',
    shortDescription: 'יסודות הכלכלה, שוק ההון, ניהול עסקי, יזמות ושיווק בעידן הדיגיטלי.',
    fullDescription: 'מגמת מנהל וכלכלה מעניקה ידע מעשי בעולם הפיננסים, חשיבה עסקית, עקרונות מיקרו ומאקרו כלכלה, ניתוח דוחות כספיים ופיתוח מיזמים עסקיים.',
    icon: 'TrendingUp',
    highlights: [
      'עקרונות המיקרו והמאקרו כלכלה ושוק ההון',
      'ניהול עסקי, יזמות, שיווק ואסטרטגיה',
      'עבודת חקר ופרויקט יזמי מעשי'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'רז קצב',
    coordinatorName: 'רז קצב',
    coordinatorContact: 'razkyk007@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-social-sciences',
    title: 'מדעי החברה',
    division: 'high_school',
    shortDescription: 'פסיכולוגיה, סוציולוגיה, הבנת נפש האדם, מבנה החברה ומחקר מדעי.',
    fullDescription: 'להבין אנשים. להבין את העולם.\nמה גורם לנו לחשוב, להרגיש ולהתנהג כפי שאנחנו? כיצד החברה שבה אנו חיים מעצבת את מי שאנחנו? בואו לחקור את השאלות הגדולות של החיים.\n\nלמה אנחנו מרגישים ומתנהגים כפי שאנחנו?\nאיך חברים, משפחה ורשתות חברתיות משפיעים עלינו?\nאיך נוצרים שינויים בחברה ובעולם?',
    sections: [
      {
        title: 'פסיכולוגיה – להבין את האדם ואת העולם שסביבו',
        text: 'הפסיכולוגיה מתעמקת בנבכי הנפש, בהתנהגות האנושית ובתהליכים המעצבים את עולמו של האדם. היא מאפשרת לנו להכיר את עצמנו, להבין אחרים ולגלות מה עומד מאחורי מחשבותינו, רגשותינו והתנהגותנו.\n\nלימודי הפסיכולוגיה יחדדו את כישורי החשיבה הביקורתית שלכם, יפתחו את יכולת ההתבוננות והניתוח וילמדו אתכם לזהות ולהבין תופעות פסיכולוגיות מורכבות.\n\nיותר מכך, הפסיכולוגיה תעניק לכם כלים להתבוננות מעמיקה באדם, להבנת עצמכם והסובבים אתכם ולפיתוח מודעות לעולם האנושי המרתק שבו אנו חיים.\n\nכי ללמוד פסיכולוגיה זה לא רק ללמוד על האדם – זה ללמוד להבין את החיים עצמם.'
      },
      {
        title: 'במהלך לימודי הפסיכולוגיה נעסוק במגוון תחומים מרתקים',
        list: [
          'פסיכולוגיה התפתחותית: כיצד האדם מתפתח ומשתנה לאורך חייו, מילדות ועד בגרות, וכיצד חוויות וסביבה משפיעות על התפתחותו.',
          'פסיכולוגיה קוגניטיבית: כיצד אנו חושבים, לומדים, זוכרים, תופסים את המציאות ומקבלים החלטות.',
          'פסיכולוגיה חברתית: כיצד החברה, הקבוצה והסביבה משפיעות על עמדותינו, על התנהגותנו ועל האופן שבו אנו מתייחסים לאחרים.',
          'רגשות: כיצד נוצרים רגשות, מה תפקידם בחיינו וכיצד הם משפיעים על המחשבות וההתנהגות שלנו.',
          'לחץ והתמודדות: כיצד מצבי לחץ משפיעים על האדם, מהם מקורות הלחץ ואילו דרכי התמודדות עומדות לרשותנו.'
        ]
      },
      {
        title: 'סוציולוגיה – לגלות כיצד החברה מעצבת אותנו',
        text: 'למה אנחנו מושפעים מהחברים שלנו? כיצד נוצרים טרנדים, ערכים ונורמות? איך המשפחה, התרבות ועולם העבודה משפיעים על הזהות שלנו?\n\nהסוציולוגיה מאפשרת לנו לבחון את הקשרים בין אנשים, קבוצות וחברות, לזהות דפוסים חברתיים ולהבין גם נקודות מבט שונות משלנו.\n\nלראות את המציאות מזווית חדשה, לשאול שאלות ולחשוב באופן ביקורתי.'
      },
      {
        title: 'מה נחקור בסוציולוגיה?',
        list: [
          'תרבות נעורים וצריכה: זהות, קבוצת השווים, תרבות, השפעה חברתית והרגלי הצריכה של בני נוער.',
          'חיים משפחתיים: משפחות מגוונות, תפקידים חברתיים ושינויים במבנה המשפחה.',
          'עולם העבודה וארגונים: זהות תעסוקתית, ארגונים, קריירה והקשר בין עבודה לחברה.',
          'גלובליזציה – עולם קטן ומרושת: כיצד העולם המחובר משפיע על התרבות, התקשורת וחיי היומיום שלנו.'
        ]
      },
      {
        title: 'שלוש שנים של גילוי וחקירה: כיתה י׳',
        list: [
          'פסיכולוגיה: מבוא לפסיכולוגיה, רגשות ולחץ, פסיכולוגיה קוגניטיבית',
          'סוציולוגיה: תרבות נעורים וצריכה, חיים משפחתיים',
          'הערכה: 30% הערכה חלופית בפסיכולוגיה ובסוציולוגיה'
        ]
      },
      {
        title: 'כיתה י״א',
        list: [
          'פסיכולוגיה: פסיכולוגיה חברתית, פסיכולוגיה התפתחותית',
          'סוציולוגיה: עולם העבודה וארגונים, גלובליזציה – עולם קטן ומרושת',
          'הערכה: 70% בגרות חיצונית בפסיכולוגיה, בגרות פנימית בסוציולוגיה'
        ]
      },
      {
        title: 'כיתה י״ב',
        list: [
          'עבודת חקר בפסיכולוגיה: מעמיקים בשאלה מחקרית ומיישמים את הידע והכלים שנרכשו במהלך הלימודים.',
          'הערכה: הערכה פנימית'
        ]
      },
      {
        title: 'סקרנים לגבי אנשים והעולם סביבכם?',
        text: 'אם אתם אוהבים לשאול שאלות, להקשיב, לחשוב ולהבין מה עומד מאחורי מה שקורה סביבכם – מגמת מדעי החברה מזמינה אתכם לגלות עולם שלם.'
      }
    ],
    icon: 'Users',
    highlights: [
      'לימודי פסיכולוגיה: תהליכי תפיסה, למידה, הנעה ורגש',
      'לימודי סוציולוגיה: תרבות, חברות, משפחה ושינויים חברתיים',
      'עבודת חקר עצמאית מונחית'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'אורה שוורץ',
    coordinatorName: 'אורה שוורץ',
    coordinatorContact: '1005339870@taded.org.il',
    hoursPerWeek: '10 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-cyber-geo',
    title: 'סייבר גיאוגרפיה',
    division: 'high_school',
    shortDescription: 'מערכות מידע גיאוגרפיות (GIS), ניתוח מרחבי, חישה מרחוק וסייבר גאוגרפי.',
    fullDescription: 'מגמה ייחודית המשלבת גיאוגרפיה אדם-סביבה יחד עם טכנולוגיות מיפוי ממוחשב, חישה מרחוק, ניתוח נתוני לוויין וסייבר מרחבי.',
    icon: 'Globe',
    highlights: [
      'מערכות GIS ומיפוי דיגיטלי מתקדם',
      'חישה מרחוק וניתוח תצלומי לוויין',
      'תכנון מרחבי, סביבה וגיאופוליטיקה'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'שחר צור ואורנה גינדי',
    coordinatorName: 'שחר צור ואורנה גינדי',
    coordinatorContact: 'shahar.tzur1@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  },
  {
    id: 'major-arabic',
    title: 'ערבית',
    division: 'high_school',
    shortDescription: 'לשפה יש כוח – שליטה בשפה הערבית הספרותית והמדוברת, לצד הבנה תרבותית והיסטורית של העולם הערבי.',
    fullDescription: 'מגמת ערבית מספקת לתלמידים כלים לשליטה בשפה הערבית הספרותית והמדוברת, לצד הבנה תרבותית והיסטורית של העולם הערבי. הלימודים מתמקדים בפיתוח מיומנויות קריאה, כתיבה ודיבור בערבית, ומאפשרים לתלמידים לתקשר בצורה אפקטיבית עם דוברי השפה.',
    icon: 'Languages',
    imageUrl: '/assets/majors/arabic-banner.jpg',
    highlights: [
      'קריאה וכתיבה בערבית ספרותית',
      'לימוד הדיאלקטים המרכזיים בערבית המדוברת',
      'חקר התרבות וההיסטוריה של עמי ערב',
      'תרגום טקסטים מורכבים והתמודדות עם מסמכים אותנטיים'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'נירה פרקש',
    coordinatorName: 'נירה פרקש',
    coordinatorContact: 'nniirraa@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: true,
    content: [
      'מגמת ערבית – לשפה יש כוח',
      'מגמת ערבית מספקת לתלמידים כלים לשליטה בשפה הערבית הספרותית והמדוברת, לצד הבנה תרבותית והיסטורית של העולם הערבי. הלימודים מתמקדים בפיתוח מיומנויות קריאה, כתיבה ודיבור בערבית, ומאפשרים לתלמידים לתקשר בצורה אפקטיבית עם דוברי השפה.'
    ],
    sections: [
      {
        title: 'נושאים מרכזיים בתכנית הלימודים',
        list: [
          'קריאה וכתיבה בערבית ספרותית.',
          'לימוד הדיאלקטים המרכזיים בערבית המדוברת.',
          'חקר התרבות וההיסטוריה של עמי ערב.',
          'תרגום טקסטים מורכבים והתמודדות עם מסמכים אותנטיים.'
        ]
      },
      {
        title: 'המיומנויות שירכשו',
        list: [
          'תקשורת שוטפת בערבית ספרותית ומדוברת.',
          'יכולת הבנה וניתוח טקסטים מורכבים.',
          'פיתוח מודעות והבנה בין-תרבותית.'
        ]
      },
      {
        title: 'הכנה לעתיד',
        text: 'המגמה מתאימה לתלמידים המעוניינים להשתלב בתחומי המודיעין, הדיפלומטיה, התרגום או האקדמיה, וכן למי שרוצה לתרום לחברה באמצעות גישור בין תרבויות.'
      }
    ]
  },
  {
    id: 'major-theater',
    title: 'תיאטרון ומחזות זמר',
    division: 'high_school',
    shortDescription: 'אמנויות הבמה, בימוי, משחק, שירה, תנועה והפקת מחזות זמר מקוריים.',
    fullDescription: 'מגמת תיאטרון ומחזות זמר משלבת עבודה מעשית ואינטנסיבית על אמנויות הבמה: משחק, פיתוח קול, כוריאוגרפיה, כתיבה דרמטית, בימוי והפקות במה מלאות.',
    icon: 'Sparkles',
    highlights: [
      'סדנאות משחק, שירה, פיתוח קול ותנועה',
      'בימוי, כתיבה דרמטית וניתוח טקסטים',
      'הפקת מופע גמר ומחזמר שנתי מול קהל'
    ],
    targetGrades: "שכבות י'-יב'",
    contactPerson: 'מוטי חובה ופסי טל',
    coordinatorName: 'מוטי חובה ופסי טל',
    coordinatorContact: 'motyhova@gmail.com',
    hoursPerWeek: '5 יח"ל לבגרות',
    isFeatured: true,
    isActive: false
  }
];

/**
 * Reset and Seed all 11 official majors into Firestore
 */
export const resetToOfficialMajors = async (): Promise<SchoolMajor[]> => {
  try {
    // 1. Delete old mock majors if exist
    const oldIds = ['major-ms-cs', 'major-ms-sport', 'major-hs-cs'];
    for (const oldId of oldIds) {
      try {
        await deleteDoc(doc(db, 'majors', oldId));
      } catch (e) {
        // ignore
      }
    }

    // 2. Set all 11 default majors
    for (const m of DEFAULT_MAJORS) {
      await setDoc(doc(db, 'majors', m.id), m, { merge: true });
    }

    saveStoredMajors(DEFAULT_MAJORS);
    return DEFAULT_MAJORS;
  } catch (err) {
    console.warn('Error resetting to official majors:', err);
    saveStoredMajors(DEFAULT_MAJORS);
    return DEFAULT_MAJORS;
  }
};

/**
 * These stored majors have no sections of their own yet, so the text
 * from the defaults is shown until someone saves sections in the admin panel.
 */
const MAJORS_WITH_CODE_CONTENT = ['major-social-sciences', 'major-biology'];

const withDefaultContent = (major: SchoolMajor): SchoolMajor => {
  if (!MAJORS_WITH_CODE_CONTENT.includes(major.id)) {
    return major;
  }
  if (major.sections && major.sections.length > 0) {
    return major;
  }
  const fallback = DEFAULT_MAJORS.find(m => m.id === major.id);
  if (!fallback) {
    return major;
  }
  return { ...major, fullDescription: fallback.fullDescription, sections: fallback.sections };
};

/**
 * Subscribe to Real-time School Majors
 */
export const subscribeToMajors = (callback: (majors: SchoolMajor[]) => void) => {
  // 1. Initial synchronous call
  callback(getStoredMajors());

  // 2. Custom local event listener for instant UI updates
  const handleLocalUpdate = (e: Event) => {
    const customEvent = e as CustomEvent<SchoolMajor[]>;
    if (customEvent.detail && Array.isArray(customEvent.detail)) {
      callback(customEvent.detail);
    } else {
      callback(getStoredMajors());
    }
  };

  window.addEventListener('majors_updated', handleLocalUpdate);
  window.addEventListener('storage', handleLocalUpdate);

  try {
    const majorsRef = collection(db, 'majors');
    const unsubscribe = onSnapshot(
      majorsRef,
      async (snapshot) => {
        if (!snapshot.empty) {
          const majors: SchoolMajor[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data() as SchoolMajor;
            majors.push({ 
              ...data, 
              id: docSnap.id,
              isActive: data.isActive === true
            });
          });

          // Check if it's the old 3 mock items or missing the official 11 majors
          const hasOldMocks = majors.some(m => m.id === 'major-ms-cs' || m.id === 'major-ms-sport');
          const hasDataAnalyst = majors.some(m => m.id === 'major-data-analyst');

          if (hasOldMocks || (!hasDataAnalyst && majors.length < 11)) {
            // Auto-migrate to 11 official majors in Firestore
            const synced = await resetToOfficialMajors();
            callback(synced);
            return;
          }

          localStorage.setItem(MAJORS_STORAGE_KEY, JSON.stringify(majors));
          callback(majors.map(withDefaultContent));
        } else {
          // Initialize defaults
          const synced = await resetToOfficialMajors();
          callback(synced);
        }
      },
      (error) => {
        console.warn('Majors real-time subscription fallback:', error);
        callback(getStoredMajors());
      }
    );
    return () => {
      window.removeEventListener('majors_updated', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
      unsubscribe();
    };
  } catch (err) {
    console.warn('Error setting up majors listener:', err);
    return () => {
      window.removeEventListener('majors_updated', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
    };
  }
};

export const getStoredMajors = (): SchoolMajor[] => {
  try {
    const raw = localStorage.getItem(MAJORS_STORAGE_KEY);
    if (!raw) {
      saveStoredMajors(DEFAULT_MAJORS);
      return DEFAULT_MAJORS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((m: SchoolMajor) => withDefaultContent({
        ...m,
        isActive: m.isActive === true
      }));
    }
  } catch (e) {
    console.error('Failed loading stored majors', e);
  }
  return DEFAULT_MAJORS;
};

export const saveStoredMajors = (majors: SchoolMajor[]) => {
  try {
    localStorage.setItem(MAJORS_STORAGE_KEY, JSON.stringify(majors));
    window.dispatchEvent(new CustomEvent('majors_updated', { detail: majors }));
  } catch (e) {
    console.error('Failed saving majors', e);
  }
};

// Sanitize object so that undefined values are replaced with null or omitted to prevent Firestore rejection
const cleanForFirestore = <T extends Record<string, any>>(obj: T): any => {
  if (obj === null || obj === undefined) return null;
  if (Array.isArray(obj)) {
    return obj.map(item => cleanForFirestore(item));
  }
  if (typeof obj === 'object') {
    const clean: Record<string, any> = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v === undefined) {
        clean[k] = null;
      } else if (v && typeof v === 'object') {
        clean[k] = cleanForFirestore(v);
      } else {
        clean[k] = v;
      }
    }
    return clean;
  }
  return obj;
};

export const addMajor = async (major: Omit<SchoolMajor, 'id'>): Promise<SchoolMajor> => {
  const all = getStoredMajors();
  const newMajor: SchoolMajor = {
    ...major,
    id: 'major-' + Date.now().toString(36)
  };
  
  const updated = [newMajor, ...all];
  saveStoredMajors(updated);

  try {
    const cleaned = cleanForFirestore(newMajor);
    await setDoc(doc(db, 'majors', newMajor.id), cleaned);
  } catch (err) {
    console.warn('Failed saving major to Firestore:', err);
    throw err;
  }

  return newMajor;
};

export const updateMajor = async (major: SchoolMajor): Promise<boolean> => {
  const all = getStoredMajors();
  const idx = all.findIndex(m => m.id === major.id);
  if (idx === -1) {
    all.push(major);
  } else {
    all[idx] = major;
  }
  
  saveStoredMajors(all);

  try {
    const cleaned = cleanForFirestore(major);
    await setDoc(doc(db, 'majors', major.id), cleaned, { merge: true });
  } catch (err) {
    console.warn('Failed updating major in Firestore:', err);
    throw err;
  }

  return true;
};

export const deleteMajor = async (majorId: string): Promise<boolean> => {
  const all = getStoredMajors();
  const updated = all.filter(m => m.id !== majorId);
  saveStoredMajors(updated);

  try {
    await deleteDoc(doc(db, 'majors', majorId));
  } catch (err) {
    console.warn('Failed deleting major in Firestore:', err);
    throw err;
  }

  return true;
};
