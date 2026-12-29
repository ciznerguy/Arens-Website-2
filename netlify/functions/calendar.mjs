import { getCalendarData } from '../lib/calendarCore.mjs';

// הנתונים נשמרים 15 דקות. אחר כך מוגש העותק השמור בזמן שמביאים עותק חדש ברקע.
const CDN_CACHE = 'public, durable, max-age=900, stale-while-revalidate=604800';

export default async function handler(req) {
  const force = new URL(req.url).searchParams.get('force') === 'true';
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Netlify-Vary': 'query=force'
  };
  try {
    const data = await getCalendarData();
    if (!force) {
      headers['Cache-Control'] = 'public, max-age=0, must-revalidate';
      headers['Netlify-CDN-Cache-Control'] = CDN_CACHE;
    }
    return new Response(JSON.stringify(data), { status: 200, headers: headers });
  } catch (err) {
    console.error('calendar error:', err);
    return new Response(JSON.stringify({ status: 'error', sheets: [] }), { status: 502, headers: headers });
  }
}

export const config = { path: '/api/calendar' };
