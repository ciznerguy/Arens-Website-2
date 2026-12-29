/**
 * לוח מבחנים ואירועים - צד שרת באתר ארנס
 * קורא את גיליון גוגל (קריאה בלבד) ומחזיר JSON לעמוד public/exams.html.
 * פונקציות העיבוד הועתקו מגרסה 19 של Code.gs באפסקריפט.
 * גרסת אתר: 1 | עודכן: 29/12/2026
 */

const SPREADSHEET_ID = '1gI69sAV-TSIkpGaEMS_iziXDQj3_NBPNyyhzLj_yamw';
const SHEET_URL = 'https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID;
const TIMEOUT_MS = 8000;

// גיבוי למקרה שלא ניתן לקרוא את רשימת הכרטיסיות מהגיליון
const DEFAULT_TABS = [
  { name: 'חט"ע', gid: '0' },
  { name: 'נחשון שכבה י', gid: '995827980' },
  { name: 'נחשון יא-2 ', gid: '2079509280' },
  { name: 'שיעורים פרטניים', gid: '762205987' }
];

async function fetchText(url, expectedType) {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  const type = res.headers.get('content-type') || '';
  if (!res.ok || type.indexOf(expectedType) === -1) {
    throw new Error('Google Sheets returned ' + res.status + ' ' + type);
  }
  return res.text();
}

async function listTabs() {
  try {
    const html = await fetchText(SHEET_URL + '/htmlview', 'text/html');
    const tabs = [];
    const pattern = /items\.push\(\{name: "((?:[^"\\]|\\.)*)"[^}]*?gid: "(\d+)"/g;
    for (const match of html.matchAll(pattern)) {
      const asJson = match[1].replace(/\\x([0-9a-fA-F]{2})/g, '\\u00$1').replace(/\\'/g, "'");
      tabs.push({ name: JSON.parse('"' + asJson + '"'), gid: match[2] });
    }
    if (tabs.length > 0) {
      return tabs;
    }
  } catch (err) {
    console.warn('Could not list tabs, using defaults:', err);
  }
  return DEFAULT_TABS;
}

/** פירוק CSV, כולל תאים עם גרשיים ושורות מרובות */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (ch !== '\r') {
      cell += ch;
    }
  }
  if (cell !== '' || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

export async function getCalendarData() {
  const tabs = await listTabs();
  const sheets = await Promise.all(tabs.map(async function (tab) {
    const csv = await fetchText(SHEET_URL + '/export?format=csv&gid=' + tab.gid, 'text/csv');
    const values = parseCsv(csv);
    if (tab.name.indexOf('שיעורים פרטניים') !== -1) {
      return parseSpecialClassesSheet(tab.name, values);
    }
    return parseCalendarSheet(tab.name, values);
  }));
  return { status: 'success', lastUpdated: new Date().toISOString(), sheets: sheets };
}

/**
 * עיבוד כרטיסיית לוח שנה רגילה (כגון חט"ע, נחשון שכבה י', נחשון יא-2)
 */
function parseCalendarSheet(name, values) {
  
  if (values.length < 2) {
    return {
      name: name,
      type: "calendar",
      columns: [],
      days: []
    };
  }

  // זיהוי עמודות השכבות/כיתות משורה 0 ושורה 1
  var row0 = values[0];
  var row1 = values[1];
  
  // עמודות נתונים מתחילות מעמודה 2 (אינדקס 2)
  var columns = [];
  var totalCols = Math.max(row0.length, row1.length);
  
  for (var c = 2; c < totalCols; c++) {
    var colName = "";
    if (row1 && row1[c] && row1[c].trim() !== "") {
      colName = row1[c].trim();
    } else if (row0 && row0[c] && row0[c].trim() !== "" && row0[c].trim() !== "לוח מבחנים ואירועים") {
      colName = row0[c].trim();
    }
    
    if (colName) {
      columns.push({
        index: c,
        name: colName,
        grade: detectGrade(colName)
      });
    }
  }

  var days = [];
  var currentMonth = "";
  var hebrewMonths = [
    "ספטמבר", "אוקטובר", "נובמבר", "דצמבר", 
    "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט"
  ];

  // עיבוד השורות החל משורה 2
  for (var r = 2; r < values.length; r++) {
    var row = values[r];
    var rawMonth = (row[0] || "").trim();
    var rawDateAndDay = (row[1] || "").trim();

    // דילוג על שורות ריקות לגמרי
    if (!rawDateAndDay && !rawMonth && !hasAnyEvent(row, 2)) {
      continue;
    }

    // בדיקה האם העמודה הראשונה מכילה שם חודש בעברית
    for (var m = 0; m < hebrewMonths.length; m++) {
      if (rawMonth.indexOf(hebrewMonths[m]) !== -1) {
        currentMonth = hebrewMonths[m];
        break;
      }
    }

    // ניתוח תאריך ויום בשבוע
    var parsedDateInfo = parseDateAndDayString(rawDateAndDay, currentMonth);
    if (parsedDateInfo.monthName && !currentMonth) {
      currentMonth = parsedDateInfo.monthName;
    }

    // איסוף אירועים לפי עמודה
    var dayEvents = [];
    var seenHolidaysOnDay = {};

    for (var colIdx = 0; colIdx < columns.length; colIdx++) {
      var colInfo = columns[colIdx];
      var cellText = (row[colInfo.index] || "").trim();
      
      if (cellText) {
        // פירוק תאים עם מספר שורות אירועים
        var subEvents = cellText.split(/\r?\n/).filter(function(line) {
          return line.trim().length > 0;
        });

        for (var se = 0; se < subEvents.length; se++) {
          var eventText = subEvents[se].trim();
          if (isUnnecessaryNotice(eventText)) {
            continue;
          }
          var eventCategory = classifyEvent(eventText);

          // חופשות וחגים מסומנים פעם אחת בלבד לכל בית הספר, ולא בנפרד לכל שכבה
          if (eventCategory.type === "holiday") {
            var holKey = eventText.replace(/[\u05F3\u05F4'"״׳\s\-]/g, "");
            if (seenHolidaysOnDay[holKey]) {
              continue; // כבר נוסף ליום זה
            }
            seenHolidaysOnDay[holKey] = true;

            dayEvents.push({
              id: "ev_" + r + "_hol_" + se,
              text: eventText,
              columnName: "כל השכבות",
              grade: "כל השכבות",
              category: "holiday",
              categoryLabel: eventCategory.label,
              color: eventCategory.color
            });
            continue;
          }
          
          dayEvents.push({
            id: "ev_" + r + "_" + colInfo.index + "_" + se,
            text: eventText,
            columnName: colInfo.name,
            grade: colInfo.grade,
            category: eventCategory.type,
            categoryLabel: eventCategory.label,
            color: eventCategory.color
          });
        }
      }
    }

    // שמירת היום
    days.push({
      rowIndex: r,
      month: currentMonth || parsedDateInfo.monthName || "כללי",
      rawDate: rawDateAndDay,
      dayOfWeek: parsedDateInfo.dayOfWeek,
      formattedDate: parsedDateInfo.formattedDate,
      isoDate: parsedDateInfo.isoDate,
      weekNumber: rawMonth && !isNaN(parseInt(rawMonth, 10)) ? parseInt(rawMonth, 10) : null,
      events: dayEvents,
      hasExams: dayEvents.some(function(e) { return e.category === "exam"; }),
      hasHolidays: dayEvents.some(function(e) { return e.category === "holiday"; })
    });
  }

  return {
    name: name,
    type: "calendar",
    columns: columns,
    days: days,
    totalEvents: days.reduce(function(acc, d) { return acc + d.events.length; }, 0)
  };
}

/**
 * עיבוד כרטיסיית "שיעורים פרטניים"
 */
function parseSpecialClassesSheet(name, values) {
  var classes = [];

  // הגיליון בנוי בשתי קבוצות עמודות או עמודות רצופות: לשכבה, מקצוע, רמה, שם המורה, יום, שעה, מיקום
  for (var r = 2; r < values.length; r++) {
    var row = values[r];
    
    // קבוצה 1: עמודות 0-6
    if (row[0] && row[1]) {
      classes.push({
        grade: (row[0] || "").trim(),
        subject: (row[1] || "").trim(),
        level: (row[2] || "").trim(),
        teacher: (row[3] || "").trim(),
        day: (row[4] || "").trim(),
        hour: (row[5] || "").trim(),
        location: (row[6] || "").trim()
      });
    }

    // קבוצה 2: עמודות 8-14
    if (row[8] && row[9]) {
      classes.push({
        grade: (row[8] || "").trim(),
        subject: (row[9] || "").trim(),
        level: (row[10] || "").trim(),
        teacher: (row[11] || "").trim(),
        day: (row[12] || "").trim(),
        hour: (row[13] || "").trim(),
        location: (row[14] || "").trim()
      });
    }
  }

  return {
    name: name,
    type: "special_classes",
    classes: classes,
    totalClasses: classes.length
  };
}

/**
 * ניתוח מחרוזת תאריך ויום
 */
function parseDateAndDayString(str, currentMonth) {
  if (!str) {
    return { dayOfWeek: "", formattedDate: "", isoDate: "", monthName: "" };
  }

  var dayOfWeek = "";
  if (str.indexOf("יום א") !== -1 || str.indexOf("יום א׳") !== -1) dayOfWeek = "ראשון";
  else if (str.indexOf("יום ב") !== -1 || str.indexOf("יום ב׳") !== -1) dayOfWeek = "שני";
  else if (str.indexOf("יום ג") !== -1 || str.indexOf("יום ג׳") !== -1) dayOfWeek = "שלישי";
  else if (str.indexOf("יום ד") !== -1 || str.indexOf("יום ד׳") !== -1) dayOfWeek = "רביעי";
  else if (str.indexOf("יום ה") !== -1 || str.indexOf("יום ה׳") !== -1) dayOfWeek = "חמישי";
  else if (str.indexOf("יום ו") !== -1 || str.indexOf("יום ו׳") !== -1) dayOfWeek = "שישי";
  else if (str.indexOf("שבת") !== -1) dayOfWeek = "שבת";

  // חיפוש תבנית תאריך DD/MM/YYYY או DD/MM
  var dateMatch = str.match(/(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/);
  var formattedDate = "";
  var isoDate = "";
  var monthName = "";

  var hebrewMonthMap = {
    8: "אוגוסט",
    9: "ספטמבר",
    10: "אוקטובר",
    11: "נובמבר",
    12: "דצמבר",
    1: "ינואר",
    2: "פברואר",
    3: "מרץ",
    4: "אפריל",
    5: "מאי",
    6: "יוני",
    7: "יולי"
  };

  if (dateMatch) {
    var day = parseInt(dateMatch[1], 10);
    var month = parseInt(dateMatch[2], 10);
    var year = dateMatch[3] ? parseInt(dateMatch[3], 10) : (month >= 8 ? 2026 : 2027);
    if (year < 100) year += 2000;

    monthName = hebrewMonthMap[month] || "";
    formattedDate = day + "/" + month + "/" + year;
    isoDate = year + "-" + (month < 10 ? "0" + month : month) + "-" + (day < 10 ? "0" + day : day);
  }

  return {
    dayOfWeek: dayOfWeek,
    formattedDate: formattedDate || str,
    isoDate: isoDate,
    monthName: monthName
  };
}

/**
 * סינון הודעות שגויות או מיותרות מהגיליון
 */
function isUnnecessaryNotice(text) {
  if (!text) return true;
  var normalized = text.trim();

  // אם הטקסט אינו מכיל אותיות כלל (למשל 0000++, +++, ---)
  if (!/[a-zA-Zא-ת]/.test(normalized)) {
    return true;
  }

  var lower = normalized.toLowerCase();
  var stripped = lower.replace(/["״'׳\-]/g, '');

  var ignoredList = [
    'חוזרים לבהס',
    'חוזרים לביהס',
    'חוזרים לבה"ס',
    'חוזרים לביה"ס',
    'חזרה לבהס',
    'חזרה לביהס',
    'חזרה ללימודים',
    'יום לימודים רגיל',
    'לימודים כרגיל',
    'שמור נחשון'
  ];

  for (var i = 0; i < ignoredList.length; i++) {
    var item = ignoredList[i];
    if (lower.indexOf(item) === 0 || stripped.indexOf(item.replace(/["״'׳\-]/g, '')) === 0) {
      return true;
    }
  }

  return false;
}

/**
 * זיהוי שכבה לפי שם עמודה
 */
function detectGrade(colName) {
  var name = colName.trim();
  if (name.indexOf("יוד") !== -1 || name.indexOf("שכבה י'") !== -1 || name.indexOf("שכבה י ") !== -1 || name === "י'") {
    return "שכבה י'";
  }
  if (name.indexOf("יא") !== -1 || name.indexOf("י\"א") !== -1) {
    return "שכבה י\"א";
  }
  if (name.indexOf("יב") !== -1 || name.indexOf("י\"ב") !== -1) {
    return "שכבה י\"ב";
  }
  return name;
}

/**
 * סיווג אירוע לפי מילות מפתח
 */
function classifyEvent(text) {
  if (!text) return { type: "general", label: "כללי", color: "gray" };

  var t = text.toLowerCase();

  // 1. מבחנים, בחנים, מתכונות, בגרויות (אדום/כתום)
  var examKeywords = [
    "מבחן", "מבחני", "בגרות", "בגרויות", "בוחן", "מתכונת", "מתכונות", 
    "מועד ב", "מבחני מעבר", "oral bagrut", "סימולציה", "הגשת משימה", 
    "דו\"ח קריאה", "אוצר מילים", "מאפייני הסיפור"
  ];
  for (var i = 0; i < examKeywords.length; i++) {
    if (t.indexOf(examKeywords[i]) !== -1) {
      return {
        type: "exam",
        label: t.indexOf("בגרות") !== -1 ? "בגרות" : (t.indexOf("בוחן") !== -1 ? "בוחן" : (t.indexOf("מתכונת") !== -1 ? "מתכונת" : "מבחן")),
        color: "rose"
      };
    }
  }

  // 2. חגים, חופשות, ימי זיכרון (סגול/אזמרגד)
  var holidayKeywords = [
    "חופש", "חופשת", "חג", "ערב חג", "ראש השנה", "ר\"ה", "ראהש", "סוכות", 
    "יוה\"כ", "כיפור", "חנוכה", "פורים", "פסח", "שבועות", "שבתון", 
    "יום הזיכרון", "יום השואה", "יום העצמאות", "צום", "הושענא רבה", "שמחת תורה"
  ];
  for (var j = 0; j < holidayKeywords.length; j++) {
    if (t.indexOf(holidayKeywords[j]) !== -1) {
      return {
        type: "holiday",
        label: "חופשה / חג",
        color: "amber"
      };
    }
  }

  // 3. אירועים, סיורים, הרצאות, טקסים (כחול)
  var eventKeywords = [
    "סיור", "הרצאה", "יום עיון", "טקס", "הצגה", "אספת הורים", "אודיטוריום",
    "שיחות אישיות", "גדנ\"ע", "סמינר", "מוזיאון", "יום שמיניות", "כנס",
    "הקלטות", "מסע", "קרב מגע", "סדנה", "סדנת", "מופע", "הבית לחדשנות",
    "חינוך -", "מתגייסים", "צו ראשון", "הרמת כוסית", "יום למידה מקוון", "ספר מחזור"
  ];
  for (var k = 0; k < eventKeywords.length; k++) {
    if (t.indexOf(eventKeywords[k]) !== -1) {
      return {
        type: "event",
        label: "אירוע / פעילות",
        color: "sky"
      };
    }
  }

  return {
    type: "general",
    label: "הודעה",
    color: "slate"
  };
}

/**
 * פונקציית עזר לבדיקה אם שורה מכילה אירוע כלשהו
 */
function hasAnyEvent(row, startCol) {
  for (var c = startCol; c < row.length; c++) {
    if (row[c] && row[c].trim().length > 0) return true;
  }
  return false;
}
