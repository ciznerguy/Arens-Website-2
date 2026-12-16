// Learning spaces (מרחבי למידה): matriculation subjects that are not majors.
import { ENGLISH_PAGE_KEY, STAFF_PERMISSIONS } from './permissions';
import { getInternalPage } from './internalPages';

export interface LearningSpace {
  key: string;   // internal page key
  name: string;
  icon: string;
}

export const LEARNING_SPACES: LearningSpace[] = [
  { key: 'course/learning/civics', name: 'אזרחות', icon: 'Scale' },
  { key: 'course/learning/history', name: 'היסטוריה', icon: 'Landmark' },
  { key: 'course/learning/bible', name: 'תנ״ך', icon: 'ScrollText' },
  { key: 'course/learning/literature', name: 'ספרות', icon: 'BookOpen' },
  { key: 'course/learning/math', name: 'מתמטיקה', icon: 'Calculator' },
  { key: ENGLISH_PAGE_KEY, name: 'אנגלית', icon: 'Globe' },
];

// Coordinator names come from the permissions table
export function getSpaceCoordinators(key: string): string {
  return STAFF_PERMISSIONS.filter(p => p.pages.includes(key)).map(p => p.name).join(', ');
}

// A space whose page holds only "בקרוב" has no content yet
export function getSpaceSummary(key: string): { isSoon: boolean; text: string } {
  const page = getInternalPage(key);
  if (!page) {
    return { isSoon: true, text: '' };
  }
  const onlySoon = page.content.length === 1 && page.content[0] === 'בקרוב';
  const hasSections = page.sections !== undefined && page.sections.length > 0;
  if (onlySoon && !hasSections) {
    return { isSoon: true, text: '' };
  }
  return { isSoon: false, text: page.subtitle || '' };
}
