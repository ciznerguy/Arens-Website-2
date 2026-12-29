import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, CalendarPlus, Clock, MapPin, X } from 'lucide-react';

// Invitations shown on the home page as admission tickets.
// A ticket is shown until the end of the event day (Israel time) and then disappears by itself.
interface EventTicket {
  id: string;
  title: string;
  subtitle: string;
  weekday: string;
  dateLabel: string;
  timeLabel: string;
  place: string;
  start: string;
  hideAt: string;
  image: string;
  imageRatio: string;
  background: string;
  stubBackground: string;
  accent: string;
}

const EVENT_TICKETS: EventTicket[] = [
  {
    id: 'high-school-evening-2026-12-29',
    title: 'ערב הסברה לתיכון ארנס',
    subtitle: 'נשמח לראותכם ולהמשיך יחד את המסע החינוכי המשותף שלנו.',
    weekday: 'יום שלישי',
    dateLabel: '29.12.26',
    timeLabel: '20:30',
    place: 'אודיטוריום בית הספר',
    start: '2026-12-29T20:30:00+02:00',
    hideAt: '2026-12-30T00:00:00+02:00',
    image: '/assets/invitations/high-school-evening-2026-12-29.jpg',
    imageRatio: '1199 / 1312',
    background: 'linear-gradient(115deg, #0B3A6F 0%, #0A2A54 100%)',
    stubBackground: '#FFC928',
    accent: '#FFD65A'
  },
  {
    id: 'majors-evening-2027-01-03',
    title: 'ערב חשיפת מגמות',
    subtitle: 'תיאטרון, Data Analyst וכיתת נחשון, לקראת שנת הלימודים הבאה.',
    weekday: 'יום ראשון',
    dateLabel: '3.1.27',
    timeLabel: '19:00',
    place: 'אודיטוריום בית הספר',
    start: '2027-01-03T19:00:00+02:00',
    hideAt: '2027-01-04T00:00:00+02:00',
    image: '/assets/invitations/majors-evening-2027-01-03.jpg',
    imageRatio: '1024 / 1536',
    background: 'linear-gradient(115deg, #2A0F63 0%, #070B3A 55%, #06245C 100%)',
    stubBackground: '#22E1F5',
    accent: '#5DEBFA'
  }
];

const STUB_WIDTH = 124;
const NOTCH = `radial-gradient(circle 11px at ${STUB_WIDTH}px 0, transparent 97%, #000)`;
const NOTCH_BOTTOM = `radial-gradient(circle 11px at ${STUB_WIDTH}px 100%, transparent 97%, #000)`;
const TICKET_SHAPE: React.CSSProperties = {
  maskImage: `${NOTCH}, ${NOTCH_BOTTOM}`,
  maskComposite: 'intersect',
  WebkitMaskImage: `${NOTCH}, ${NOTCH_BOTTOM}`,
  WebkitMaskComposite: 'source-in'
};

function israelDay(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(date);
}

function toIcsDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function downloadCalendarFile(ticket: EventTicket) {
  // The invitation has no end time, so the calendar entry has only a start time
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//arens.org.il//events//HE',
    'BEGIN:VEVENT',
    `UID:${ticket.id}@arens.org.il`,
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(new Date(ticket.start))}`,
    `SUMMARY:${ticket.title}`,
    `LOCATION:${ticket.place}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ];
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${ticket.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function Countdown({ ticket, now }: { ticket: EventTicket; now: Date }) {
  const start = new Date(ticket.start);
  if (israelDay(now) === israelDay(start)) {
    return <span className="text-2xl font-black leading-none">הערב!</span>;
  }

  const minutesLeft = Math.max(0, Math.ceil((start.getTime() - now.getTime()) / 60000));
  const parts = [
    { value: Math.floor(minutesLeft / 1440), label: 'ימים' },
    { value: Math.floor((minutesLeft % 1440) / 60), label: 'שעות' },
    { value: minutesLeft % 60, label: 'דקות' }
  ];
  return (
    <span className="flex flex-col items-center gap-1">
      <span className="text-[11px] font-bold leading-none">מתחילים בעוד</span>
      <span className="flex items-start gap-2">
        {parts.map((part) => (
          <span key={part.label} className="flex flex-col items-center">
            <span className="text-xl font-black leading-none tabular-nums">{part.value}</span>
            <span className="text-[10px] font-bold mt-1 leading-none">{part.label}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

function InvitationDialog({ ticket, onClose }: { ticket: EventTicket; onClose: () => void }) {
  const reduceMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      if (previousFocus) {
        previousFocus.focus();
      }
    };
  }, [onClose]);

  let flipFrom = { rotateY: 0, scale: 0.55 };
  if (reduceMotion) {
    flipFrom = { rotateY: 180, scale: 1 };
  }

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 p-4 font-['Rubik',sans-serif]"
      style={{ background: 'rgba(5, 10, 30, 0.82)', perspective: '1600px' }}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={`הזמנה: ${ticket.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative"
        style={{
          aspectRatio: ticket.imageRatio,
          width: `min(92vw, 34rem, calc((100svh - 7.5rem) * ${ticket.imageRatio}))`,
          transformStyle: 'preserve-3d'
        }}
        initial={flipFrom}
        animate={{ rotateY: 180, scale: 1 }}
        exit={flipFrom}
        transition={{ duration: 0.9, ease: [0.45, 0, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="absolute inset-0 rounded-2xl flex items-center justify-center p-6 text-center text-2xl font-black"
          style={{ background: ticket.background, color: '#FFFFFF', backfaceVisibility: 'hidden' }}
          aria-hidden="true"
        >
          {ticket.title}
        </div>
        <img
          src={ticket.image}
          alt={`הזמנה: ${ticket.title}, ${ticket.weekday} ${ticket.dateLabel} בשעה ${ticket.timeLabel}, ${ticket.place}. ${ticket.subtitle}`}
          className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl"
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
        />
      </motion.div>

      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => downloadCalendarFile(ticket)}
          className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl font-black text-sm cursor-pointer active:scale-95 transition-transform"
          style={{ background: ticket.stubBackground, color: '#071328' }}
        >
          <CalendarPlus className="w-4 h-4" />
          <span>הוספה ליומן</span>
        </button>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl font-bold text-sm cursor-pointer active:scale-95 transition-transform"
          style={{ background: '#FFFFFF', color: '#071328' }}
        >
          <X className="w-4 h-4" />
          <span>סגירה</span>
        </button>
      </div>
    </motion.div>
  );
}

export function EventTickets() {
  const [now, setNow] = useState(() => new Date());
  const [openTicket, setOpenTicket] = useState<EventTicket | null>(null);
  const reduceMotion = useReducedMotion();
  const closeDialog = React.useCallback(() => setOpenTicket(null), []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const tickets = EVENT_TICKETS.filter((ticket) => now.getTime() < new Date(ticket.hideAt).getTime());
  if (tickets.length === 0) {
    return null;
  }

  let layout = 'max-w-2xl mx-auto w-full';
  if (tickets.length > 1) {
    layout = 'lg:grid-cols-2';
  }
  let entrance: { opacity: number; y: number; rotate: number } | false = { opacity: 0, y: 50, rotate: -2 };
  if (reduceMotion) {
    entrance = false;
  }

  // On tall screens the tickets rise higher over the opening photo, so the date is visible without scrolling
  return (
    <section aria-label="הזמנות לאירועים" className={`relative z-20 -mt-28 [@media(min-height:800px)]:-mt-56 grid grid-cols-1 gap-4 ${layout}`}>
      {tickets.map((ticket, index) => (
        <motion.article
          key={ticket.id}
          initial={entrance}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.3 + index * 0.15, ease: 'easeOut' }}
          style={{ filter: 'drop-shadow(0 10px 18px rgba(7, 19, 40, 0.35))' }}
        >
          <div className="flex h-full min-h-[164px] rounded-2xl overflow-hidden" style={TICKET_SHAPE}>
            <button
              type="button"
              onClick={() => setOpenTicket(ticket)}
              className="flex-1 min-w-0 flex flex-col justify-center gap-2 p-4 sm:p-5 text-right cursor-pointer group"
              style={{ background: ticket.background, color: '#FFFFFF' }}
            >
              <span className="text-xs font-bold" style={{ color: ticket.accent }}>הזמנה להורים</span>
              <span className="text-xl sm:text-2xl font-black leading-tight">{ticket.title}</span>
              <span className="text-[13px] leading-snug" style={{ color: 'rgba(255, 255, 255, 0.88)' }}>{ticket.subtitle}</span>
              <span className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" style={{ color: ticket.accent }} />
                  {ticket.weekday} {ticket.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4" style={{ color: ticket.accent }} />
                  {ticket.timeLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" style={{ color: ticket.accent }} />
                  {ticket.place}
                </span>
              </span>
              <span className="text-[13px] font-black underline underline-offset-4 group-hover:no-underline" style={{ color: ticket.accent }}>
                להזמנה המלאה
              </span>
            </button>
            <div
              className="shrink-0 flex flex-col items-center justify-center gap-4 px-2 text-center"
              style={{ width: STUB_WIDTH, background: ticket.stubBackground, color: '#071328', borderRight: '2px dashed rgba(7, 19, 40, 0.45)' }}
            >
              <Countdown ticket={ticket} now={now} />
              <button
                type="button"
                onClick={() => downloadCalendarFile(ticket)}
                className="inline-flex items-center justify-center gap-1 min-h-11 px-2 rounded-xl text-xs font-black cursor-pointer active:scale-95 transition-transform"
                style={{ background: '#071328', color: '#FFFFFF' }}
              >
                <CalendarPlus className="w-4 h-4" />
                <span>הוספה ליומן</span>
              </button>
            </div>
          </div>
        </motion.article>
      ))}

      {createPortal(
        <AnimatePresence>
          {openTicket && <InvitationDialog ticket={openTicket} onClose={closeDialog} />}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
