import React from 'react';
import { ArrowRight, Heart, HeartHandshake, Award, Users, GraduationCap, BookOpen, Sparkles } from 'lucide-react';
import { getInternalPage } from '../data/internalPages';

export interface HubItem {
  title: string;
  subtitle?: string;
  desc?: string;
  icon: any;
  badge: string;
  badgeColor: string;
  accentBorder: string;
  iconBg: string;
  textColor: string;
  image?: string;
  url: string;
}

export interface HubGroup {
  title: string;
  items: HubItem[];
}

const TONES: Record<string, { badgeColor: string; accentBorder: string; iconBg: string; textColor: string }> = {
  rose: { badgeColor: 'bg-rose-500/15 text-rose-300 border-rose-500/30', accentBorder: 'hover:border-rose-400/60', iconBg: 'bg-rose-500/15 text-rose-400', textColor: 'group-hover:text-rose-300' },
  pink: { badgeColor: 'bg-pink-500/15 text-pink-300 border-pink-500/30', accentBorder: 'hover:border-pink-400/60', iconBg: 'bg-pink-500/15 text-pink-400', textColor: 'group-hover:text-pink-300' },
  amber: { badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/30', accentBorder: 'hover:border-amber-400/60', iconBg: 'bg-amber-500/15 text-amber-400', textColor: 'group-hover:text-amber-300' },
  cyan: { badgeColor: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30', accentBorder: 'hover:border-cyan-400/60', iconBg: 'bg-cyan-500/15 text-cyan-400', textColor: 'group-hover:text-cyan-300' },
  emerald: { badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', accentBorder: 'hover:border-emerald-400/60', iconBg: 'bg-emerald-500/15 text-emerald-400', textColor: 'group-hover:text-emerald-300' },
  indigo: { badgeColor: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30', accentBorder: 'hover:border-indigo-400/60', iconBg: 'bg-indigo-500/15 text-indigo-400', textColor: 'group-hover:text-indigo-300' },
  violet: { badgeColor: 'bg-violet-500/15 text-violet-300 border-violet-500/30', accentBorder: 'hover:border-violet-400/60', iconBg: 'bg-violet-500/15 text-violet-400', textColor: 'group-hover:text-violet-300' }
};

export const ICONS = { Heart, HeartHandshake, Award, Users, GraduationCap, BookOpen, Sparkles };

// Builds a card from an existing internal page: title, subtitle and first paragraph come from the page itself
export function pageItem(url: string, badge: string, tone: string, icon: any, overrideTitle?: string): HubItem | null {
  const p: any = getInternalPage(url);
  if (!p) {
    return null;
  }
  let image = '';
  if (p.sections) {
    for (const sec of p.sections) {
      if (!image && sec.images && sec.images.length > 0) {
        image = sec.images[0].url;
      }
    }
  }
  const t = TONES[tone];
  return {
    title: overrideTitle || p.title,
    subtitle: p.subtitle,
    desc: p.content && p.content.length > 0 ? p.content[0] : '',
    icon,
    badge,
    badgeColor: t.badgeColor,
    accentBorder: t.accentBorder,
    iconBg: t.iconBg,
    textColor: t.textColor,
    image: image || undefined,
    url
  };
}

export function customItem(url: string, title: string, subtitle: string, desc: string, badge: string, tone: string, icon: any): HubItem {
  const t = TONES[tone];
  return { title, subtitle, desc, icon, badge, badgeColor: t.badgeColor, accentBorder: t.accentBorder, iconBg: t.iconBg, textColor: t.textColor, url };
}

interface HubGroupsProps {
  groups: HubGroup[];
  onNavigateToPage: (url: string) => void;
}

export const HubGroups: React.FC<HubGroupsProps> = ({ groups, onNavigateToPage }) => {
  return (
    <div className="space-y-8 pt-2">
      {groups.map((group, gIdx) => {
        const items = group.items.filter(i => i);
        if (items.length === 0) {
          return null;
        }
        return (
          <div key={gIdx} className="space-y-3">
            <h4 className="font-extrabold text-base md:text-lg text-white border-b border-school-line/60 pb-2">
              {group.title}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => onNavigateToPage(item.url)}
                    className={`group rounded-2xl bg-[#0b1324] hover:bg-[#101b33] border border-school-line/60 ${item.accentBorder} shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between overflow-hidden`}
                  >
                    {item.image && (
                      <div className="relative h-36 w-full overflow-hidden bg-school-panel2">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1324] via-transparent to-transparent" />
                      </div>
                    )}
                    <div className="p-5 space-y-3 text-right flex-1 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center font-black group-hover:scale-110 transition-transform`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                            {item.badge}
                          </span>
                        </div>
                        <div>
                          <h5 className={`font-black text-sm md:text-base text-white ${item.textColor} transition-colors`}>
                            {item.title}
                          </h5>
                          {item.subtitle && (
                            <p className="text-xs text-school-muted font-medium mt-0.5">{item.subtitle}</p>
                          )}
                        </div>
                        {item.desc && (
                          <p className="text-xs text-school-muted/80 leading-relaxed line-clamp-2">{item.desc}</p>
                        )}
                      </div>
                      <div className="pt-4 mt-2 border-t border-white/5 flex items-center justify-between text-xs font-bold text-school-cyan group-hover:text-cyan-300">
                        <span>כניסה לדף</span>
                        <ArrowRight className="w-4 h-4 -scale-x-100 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
