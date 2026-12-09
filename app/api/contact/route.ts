import { createHash } from 'node:crypto';

import { deliverInquiry, readInquiryMailConfig, type Inquiry } from '../../../lib/inquiry-mail';
import { isEmail, isValidReply } from '../../../lib/inquiry-validation';

export const runtime = 'nodejs';

const fieldLimits = {
  name: 120,
  replyTo: 200,
  location: 160,
  service: 160,
  timeline: 160,
  size: 160,
  project: 5000,
} satisfies Record<keyof Inquiry, number>;

const attempts = new Map<string, { count: number; expires: number }>();
let globalWindow = { count: 0, expires: 0 };

function allowInquiry(replyTo: string) {
  // This limits bursts within each server instance.
  const now = Date.now();
  if (now >= globalWindow.expires) globalWindow = { count: 0, expires: now + 60_000 };
  if (++globalWindow.count > 30) return false;

  for (const [key, attempt] of attempts) {
    if (now >= attempt.expires) attempts.delete(key);
  }
  const contact = isEmail(replyTo) ? replyTo.toLowerCase() : replyTo.replace(/\D/g, '');
  const key = createHash('sha256').update(contact).digest('hex');
  const attempt = attempts.get(key) ?? { count: 0, expires: now + 900_000 };
  attempts.set(key, attempt);
  return ++attempt.count <= 3;
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing request body');

  const chunks: Uint8Array[] = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 40_000) {
      await reader.cancel();
      throw new RangeError('Request body too large');
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
}

function parseInquiry(body: unknown): Inquiry | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const values = body as Record<string, unknown>;
  if (values.website !== undefined && values.website !== '') return null;

  const inquiry = {} as Inquiry;
  for (const field of Object.keys(fieldLimits) as Array<keyof Inquiry>) {
    const value = values[field] === undefined ? '' : values[field];
    if (typeof value !== 'string' || value.length > fieldLimits[field] || value.includes('\0') ||
        (field !== 'project' && /[\r\n]/.test(value))) return null;
    inquiry[field] = value.trim();
  }
  return inquiry.name && inquiry.project && isValidReply(inquiry.replyTo) ? inquiry : null;
}

function respond(status: number) {
  return Response.json({ ok: status === 200 }, {
    status,
    headers: { 'Cache-Control': 'no-store', ...(status === 429 ? { 'Retry-After': '900' } : {}) },
  });
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== new URL(request.url).origin) return respond(403);
  const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
  if (contentType !== 'application/json') return respond(415);

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return respond(error instanceof RangeError ? 413 : 400);
  }
  const inquiry = parseInquiry(body);
  if (!inquiry) return respond(400);

  const config = readInquiryMailConfig();
  if (!config) return respond(503);
  if (!allowInquiry(inquiry.replyTo)) return respond(429);

  try {
    const result = await deliverInquiry(config, inquiry);
    if (result.accepted) return respond(200);
    console.error('SMTP.com did not accept the Bowman inquiry.', { status: result.providerStatus });
  } catch {
    console.error('SMTP.com delivery could not be confirmed for the Bowman inquiry.');
  }
  return respond(502);
}
