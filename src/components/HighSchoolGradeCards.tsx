import React from 'react';
import { Compass, TrendingUp, Award, Heart, HeartHandshake, Users, BookOpen, GraduationCap } from 'lucide-react';
import { HubGroups, HubGroup, pageItem, customItem } from './HubGroups';

interface HighSchoolGradeCardsProps {
  onNavigateToPage: (url: string) => void;
}

export const HighSchoolGradeCards: React.FC<HighSchoolGradeCardsProps> = ({ onNavigateToPage }) => {
  const groups: HubGroup[] = [
    {
      title: 'שכבות י׳, יא׳, יב׳',
      items: [
        pageItem('course/%d7%97%d7%98%d7%a2-2/%d7%a4%d7%95%d7%a1%d7%98-%d7%90%d7%91%d7%90-%d7%a9%d7%9b%d7%91%d7%aa-%d7%99/', "שכבה י'", 'indigo', Compass),
        pageItem('course/%d7%97%d7%98%d7%a2-2/%d7%90%d7%91%d7%90-%d7%a9%d7%9b%d7%91%d7%aa-%d7%99%d7%90/', "שכבה יא'", 'violet', TrendingUp),
        pageItem('course/%d7%97%d7%98%d7%a2-2/%d7%a9%d7%9b%d7%91%d7%aa-%d7%99%d7%91/', "שכבה יב'", 'amber', Award)
      ] as any
    },
    {
      title: 'חינוך חברתי וערכי בתיכון',
      items: [
        pageItem('course/%d7%97%d7%99%d7%a0%d7%95%d7%9a-%d7%97%d7%91%d7%a8%d7%aa%d7%99/', 'חינוך חברתי', 'rose', Heart),
        pageItem('course/high-school/community-engagement', 'ערכים ונתינה', 'pink', HeartHandshake),
        pageItem('course/idf-preparation', 'הכנה לצה"ל', 'indigo', Award),
        pageItem('course/high-school/oct7-memorial-day', "שכבות י'-יב'", 'rose', Heart),
        pageItem('course/high-school/rabin-memorial-ceremony', "שכבות י'-יב'", 'amber', Heart)
      ] as any
    },
    {
      title: 'ייעוץ ורווחת התלמיד',
      items: [
        pageItem('course/%d7%99%d7%a2%d7%95%d7%a5/', 'ייעוץ', 'emerald', Heart),
        pageItem('course/counseling/grade-10', "שכבה י'", 'emerald', Heart),
        pageItem('course/counseling/grade-11', "שכבה יא'", 'emerald', Heart),
        pageItem('course/counseling/grade-12', "שכבה יב'", 'emerald', Heart)
      ] as any
    },
    {
      title: 'אקדמיה ומגמות',
      items: [
        customItem('majors', 'חוברת מגמות תשפ״ז', 'מגמות לימוד מתקדמות', 'קטלוג המגמות של החטיבה העליונה', 'מגמות', 'cyan', BookOpen),
        pageItem('course/tzomchim-ladaat', 'צומחים לדעת', 'emerald', GraduationCap)
      ] as any
    },
    {
      title: 'שירותים להורים',
      items: [
        pageItem('course/%d7%aa%d7%a9%d7%9c%d7%95%d7%9e%d7%99-%d7%94%d7%95%d7%a8%d7%99%d7%9d-%d7%97%d7%98%d7%99%d7%91%d7%94-%d7%a2%d7%9c%d7%99%d7%95%d7%a0%d7%94/', 'להורים', 'violet', BookOpen)
      ] as any
    }
  ];

  return <HubGroups groups={groups} onNavigateToPage={onNavigateToPage} />;
};
