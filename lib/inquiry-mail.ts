import 'server-only';

import { isEmail } from './inquiry-validation';

export function readInquiryMailConfig() {
  const apiKey = process.env.SMTP_API?.trim();
  const channel = process.env.SMTP_CHANNEL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !channel || !from || !to || !isEmail(from) || !isEmail(to)) return null;
  return { apiKey, channel, from, to };
}

export type Inquiry = {
  name: string;
  replyTo: string;
  location: string;
  service: string;
  timeline: string;
  size: string;
  project: string;
};

function wasAccepted(result: unknown) {
  if (!result || typeof result !== 'object' || !('status' in result) || result.status !== 'success' ||
      !('data' in result) || !result.data || typeof result.data !== 'object') return false;

  const data = result.data;
  if ('msg_id' in data && typeof data.msg_id === 'string' && data.msg_id.trim()) return true;
  return 'message' in data && typeof data.message === 'string' &&
    /^accepted,\s*msg_id:\s*[a-zA-Z0-9][a-zA-Z0-9._-]*\s*$/i.test(data.message);
}

export async function deliverInquiry(config: NonNullable<ReturnType<typeof readInquiryMailConfig>>, inquiry: Inquiry) {
  const details = [
    ['Name', inquiry.name],
    ['Email or phone', inquiry.replyTo],
    ['Project location', inquiry.location],
    ['Service', inquiry.service],
    ['Preferred timeline', inquiry.timeline],
    ['Approximate size', inquiry.size],
  ];
  const text = [
    'New quote request from the Bowman Construction website.',
    '',
    ...details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    '',
    'Project details:',
    inquiry.project,
  ].join('\n');

  const response = await fetch('https://api.smtp.com/v4/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-SMTPCOM-API': config.apiKey,
    },
    body: JSON.stringify({
      channel: config.channel,
      recipients: { to: [{ address: config.to }] },
      originator: {
        from: { name: 'Bowman Construction', address: config.from },
        ...(isEmail(inquiry.replyTo) ? { reply_to: { address: inquiry.replyTo } } : {}),
      },
      subject: 'New Bowman Construction Quote Request',
      body: { parts: [{ type: 'text/plain', charset: 'UTF-8', content: text }] },
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) return { accepted: false, providerStatus: response.status };
  const result: unknown = await response.json();
  return { accepted: wasAccepted(result), providerStatus: response.status };
}
