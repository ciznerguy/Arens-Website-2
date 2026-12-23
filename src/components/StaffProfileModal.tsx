import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, X } from 'lucide-react';
import { StaffMember } from '../types';
import { getStaffCredo } from '../data/internalPages';
import { TeacherAvatar } from './TeacherAvatar';
import { EmailContactButton } from './EmailContactButton';

interface StaffProfileModalProps {
  member: StaffMember | null;
  onClose: () => void;
}

/** The full staff card popup, with the "אני מאמין" letter when the staff member has one */
export const StaffProfileModal: React.FC<StaffProfileModalProps> = ({ member, onClose }) => {
  useEffect(() => {
    if (!member) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [member, onClose]);

  const credo = member ? getStaffCredo(member.name) : null;

  return createPortal(
    <AnimatePresence>
      {member && (
        <div 
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-[#0F172A]/70 backdrop-blur-md animate-fade-in"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.35 }}
            className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-200 overflow-hidden text-right relative flex flex-col max-h-[90vh] font-['Rubik',sans-serif]"
            dir="rtl"
            role="dialog"
            aria-modal="true"
            aria-label={member.name}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative top accent */}
            <div className="h-2 w-full bg-gradient-to-r from-[#1D4ED8] via-[#FEA619] to-[#1D4ED8]" />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 left-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer z-10"
              title="סגור חלונית"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 min-h-0 custom-scrollbar">
              {/* Avatar and Header */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-right pt-1">
                <TeacherAvatar
                  name={member.name}
                  imageUrl={member.imageUrl}
                  className="w-24 h-24 rounded-2xl shadow-lg border-2 border-white ring-2 ring-[#1D4ED8]/20 object-cover shrink-0"
                  textClassName="text-2xl font-black"
                />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                    <span className="text-xs font-black px-3 py-1 rounded-full bg-blue-100 text-[#0037B0]">
                      {member.role}
                    </span>
                    {member.isManagement && (
                      <span className="text-xs font-black px-2.5 py-1 rounded-full bg-amber-100 text-[#855300]">
                        הנהלת בית הספר
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-black text-[#0F172A]">
                    {member.name}
                  </h3>
                  {member.roleDescription && member.roleDescription !== member.role && (
                    <p className="text-xs font-bold text-[#434655]">
                      {member.roleDescription}
                    </p>
                  )}
                </div>
              </div>

              {/* Bio / Educational Role */}
              <div className="bg-[#FAF8FF] p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-1.5">
                <h4 className="text-xs font-black text-[#855300] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>אודות ותפקיד חינוכי</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#434655] leading-relaxed whitespace-pre-wrap">
                  {member.bio || `${member.name} משמש/ת בתפקיד ${member.role} בבית הספר השש-שנתי ע״ש משה ארנס. שותפ/ה לעשייה החינוכית, הערכית והפדגוגית למען התלמידים והקהילה.`}
                </p>
              </div>

              {/* The "אני מאמין" letter, only for staff who wrote one */}
              {credo && (
                <div className="bg-rose-50/60 p-4 sm:p-5 rounded-2xl border border-rose-100 space-y-3">
                  <h4 className="text-sm font-black text-rose-700 flex items-center gap-1.5">
                    <Heart className="w-4 h-4" />
                    <span>אני מאמין</span>
                  </h4>
                  {credo.content.map((paragraph, index) => (
                    <p key={index} className="text-sm text-[#334155] leading-relaxed whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {/* Email Contact (Official Email Only - No Phone Numbers) */}
              {member.email && (
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-2.5">
                  <EmailContactButton
                    email={member.email}
                    name={member.name}
                    label="שליחת פנייה ישירה בדוא״ל"
                    iconClassName="w-4 h-4"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-black text-xs sm:text-sm shadow-md active:scale-95 transition-all cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 px-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">שש-שנתי משה ארנס • פתח תקווה</span>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              >
                סגירה
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
