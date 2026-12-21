import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { enquirySchema } from '@/lib/enquiry-schema';

export const runtime = 'nodejs';

const hits = new Map<string, number[]>();
const seen = new Map<string, number>();
const WINDOW = 10 * 60_000, LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now); hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again shortly.' }, { status: 429 });

  const text = await req.text();
  if (text.length > 20_000) return NextResponse.json({ ok: false, error: 'Request too large.' }, { status: 413 });

  let body: unknown;
  try { body = JSON.parse(text); } catch { return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot is a bot: acknowledge without storing.
    if ((body as { website?: string })?.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: 'Please check the highlighted fields.', fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { website: _hp, startedAt, ...data } = parsed.data;
  if (startedAt && Date.now() - startedAt < 2500) return NextResponse.json({ ok: true }); // too fast to be human

  // Duplicate-submission protection
  if (seen.has(data.submissionId)) return NextResponse.json({ ok: true, duplicate: true });

  const record = { ...data, receivedAt: new Date().toISOString(), source: 'website', delivery: 'stored' as string };

  try {
    const dir = path.join(process.cwd(), '.data');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, 'enquiries.jsonl'), JSON.stringify(record) + '\n', 'utf8');
  } catch (err) {
    console.error('[enquiry] persistence failed', err);
    // Never report success if the enquiry was not saved.
    return NextResponse.json({ ok: false, error: 'We could not save your enquiry. Please try again.' }, { status: 500 });
  }
  seen.set(data.submissionId, Date.now());

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(record), signal: AbortSignal.timeout(5000) });
      if (!res.ok) throw new Error(String(res.status));
    } catch (err) {
      console.error('[enquiry] webhook delivery failed (enquiry is stored)', err);
    }
  }
  return NextResponse.json({ ok: true });
}
