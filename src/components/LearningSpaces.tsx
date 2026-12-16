import React from 'react';
import { ArrowRight, ArrowLeft, ChevronLeft, User, Scale, Landmark, ScrollText, BookOpen, Calculator, Globe } from 'lucide-react';
import { LEARNING_SPACES, getSpaceCoordinators, getSpaceSummary } from '../data/learningSpaces';

interface GridProps {
  onSelect: (pageKey: string) => void;
}

const ICONS: Record<string, React.ElementType> = { Scale, Landmark, ScrollText, BookOpen, Calculator, Globe };

export const LearningSpacesGrid: React.FC<GridProps> = ({ onSelect }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" dir="rtl">
    {LEARNING_SPACES.map(space => {
      const Icon = ICONS[space.icon];
      const summary = getSpaceSummary(space.key);
      const coordinators = getSpaceCoordinators(space.key);
      return (
        <div
          key={space.key}
          onClick={() => onSelect(space.key)}
          className="bg-school-panel hover:bg-school-panel2 rounded-3xl p-6 border border-school-line hover:border-school-cyan/60 transition-all cursor-pointer flex flex-col justify-between gap-4 group shadow-lg hover:-translate-y-1 text-right"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-3.5 rounded-2xl bg-school-cyan/10 text-school-cyan border border-school-cyan/20">
                <Icon className="w-6 h-6" />
              </div>
              {summary.isSoon && (
                <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/50">
                  בקרוב
                </span>
              )}
            </div>
            <div>
              <h3 className="text-lg font-bold text-school-text group-hover:text-school-cyan transition-colors">{space.name}</h3>
              {summary.text && (
                <p className="text-school-muted text-xs mt-2 leading-relaxed line-clamp-3">{summary.text}</p>
              )}
            </div>
            {coordinators && (
              <div className="flex items-center gap-1.5 text-[11px] text-school-muted">
                <User className="w-3.5 h-3.5 text-school-cyan shrink-0" />
                <span>רכז/ת: {coordinators}</span>
              </div>
            )}
          </div>
          <div className="pt-4 border-t border-school-line/50 flex items-center justify-between text-xs text-school-cyan font-bold">
            <span>מעבר למרחב הלמידה</span>
            <ChevronLeft className="w-4 h-4" />
          </div>
        </div>
      );
    })}
  </div>
);

export const LearningSpacesSection: React.FC<GridProps & { onExploreAll: () => void }> = ({ onSelect, onExploreAll }) => (
  <section id="learning-spaces-section" className="space-y-4" dir="rtl">
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-xl sm:text-2xl font-black text-school-text">מרחבי למידה</h2>
      <button type="button" onClick={onExploreAll} className="text-xs text-school-cyan font-black flex items-center gap-1 hover:underline cursor-pointer">
        <span>לכל המרחבים</span>
        <ArrowLeft className="w-3.5 h-3.5" />
      </button>
    </div>
    <LearningSpacesGrid onSelect={onSelect} />
  </section>
);

export const LearningSpacesExplorer: React.FC<GridProps & { onBack: () => void }> = ({ onSelect, onBack }) => (
  <div className="min-h-screen bg-slate-900 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 font-sans" dir="rtl">
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-800 pb-6">
        <button
          onClick={onBack}
          className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700 flex items-center gap-2 text-sm font-medium cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          חזרה לפורטל
        </button>
        <div>
          <h1 className="text-2xl font-bold text-school-text">מרחבי למידה</h1>
          <p className="text-school-muted text-xs mt-0.5">מקצועות עם בגרות שאינם מגמה</p>
        </div>
      </div>
      <LearningSpacesGrid onSelect={onSelect} />
    </div>
  </div>
);
