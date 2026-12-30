/* Receives the booking form and emails it to the JASPA inbox through Resend.
   Settings (Vercel > Project > Settings > Environment Variables):
     RESEND_API_KEY  key from resend.com
     ENQUIRY_TO      the inbox that receives enquiries
     ENQUIRY_FROM    optional sender on a domain verified in Resend
   Turn it on in orbit.html: SEND_TO = '/api/enquiry' */
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const line = (v, max) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '';
const HELP = ['Brand', 'Ads', 'Content', 'Website', 'Not sure yet'];

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin) { let host; try { host = new URL(origin).host; } catch {} if (host !== new URL(request.url).host) return reply(403, { error: 'origin' }); }
  const raw = await request.text();
  if (raw.length > 10000) return reply(413, { error: 'too long' });
  let d; try { d = JSON.parse(raw); } catch { return reply(400, { error: 'json' }); }
  if (!d || typeof d !== 'object') return reply(400, { error: 'json' });
  if (d.website) return reply(200, { ok: true }); // hidden field: only bots fill it in

  const name = line(d.name, 80), email = line(d.email, 120);
  const help = Array.isArray(d.help) ? HELP.filter(h => d.help.includes(h)) : [];
  const message = typeof d.message === 'string' ? d.message.trim().slice(0, 1500) : '';
  if (!name || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email)) return reply(422, { error: 'details' });

  const { RESEND_API_KEY: key, ENQUIRY_TO: to, ENQUIRY_FROM: from = 'JASPA website <onboarding@resend.dev>' } = process.env;
  if (!key || !to) { console.error('Enquiry form: RESEND_API_KEY or ENQUIRY_TO is not set'); return reply(503, { error: 'not set up' }); }
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Free call: ${name}`, text: [`Name: ${name}`, `Email: ${email}`, `Help with: ${help.join(', ') || 'not said'}`, '', message || 'No message.'].join('\n') })
    });
    if (!r.ok) { console.error('Enquiry form: Resend answered', r.status); return reply(502, { error: 'send' }); }
  } catch (e) { console.error('Enquiry form: Resend unreachable', e.name); return reply(502, { error: 'send' }); }
  return reply(200, { ok: true });
}
