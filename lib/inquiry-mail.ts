import 'server-only';

import { isEmail } from './inquiry-validation';
import { siteUrl } from './seo';

export function readInquiryMailConfig() {
  const apiKey = process.env.SMTP_API?.trim();
  const channel = process.env.SMTP_CHANNEL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const bcc = process.env.CONTACT_BCC_EMAIL?.trim();
  if (!apiKey || !channel || !from || !to || !isEmail(from) || !isEmail(to)) return null;
  if (bcc && !isEmail(bcc)) return null;
  return { apiKey, channel, from, to, bcc: bcc?.toLowerCase() === to.toLowerCase() ? undefined : bcc };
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

const htmlEntities: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => htmlEntities[character]);
}

export function createInquiryEmail(inquiry: Inquiry) {
  const details = [
    ['Name', inquiry.name],
    ['Email or phone', inquiry.replyTo],
    ['Project location', inquiry.location],
    ['Service', inquiry.service],
    ['Preferred timeline', inquiry.timeline],
    ['Approximate size', inquiry.size],
  ].filter(([, value]) => value);
  const text = [
    'New quote request from the Bowman Construction website.',
    '',
    ...details.map(([label, value]) => `${label}: ${value}`),
    '',
    'Project details:',
    inquiry.project,
  ].join('\n');

  const emailReply = isEmail(inquiry.replyTo);
  const [phone, extension] = inquiry.replyTo.split(/(?:x|ext\.?)\s*/i);
  const replyHref = emailReply
    ? `mailto:${encodeURIComponent(inquiry.replyTo).replace('%40', '@')}`
    : `tel:${phone.startsWith('+') ? '+' : ''}${phone.replace(/\D/g, '')}${extension ? `;ext=${extension.replace(/\D/g, '')}` : ''}`;
  const rows = details.map(([label, value]) => `
    <tr>
      <th scope="row" width="36%" align="left" valign="top" style="padding:10px 12px 10px 0;border-bottom:1px solid #dcecf4;color:#355c72;font-size:13px;line-height:1.5;">${label}</th>
      <td valign="top" style="padding:10px 0;border-bottom:1px solid #dcecf4;color:#173d54;font-size:15px;line-height:1.5;overflow-wrap:anywhere;word-break:break-word;">${label === 'Email or phone'
        ? `<a href="${escapeHtml(replyHref)}" style="color:#245b7b;text-decoration:underline;">${escapeHtml(value)}</a>`
        : escapeHtml(value)}</td>
    </tr>`).join('');
  const logo = siteUrl ? `<td width="54" valign="middle" style="padding-right:13px;"><img src="${siteUrl}/assets/bowman-logo.png" width="52" height="52" alt="" style="display:block;border:0;background:#ffffff;border-radius:8px;"></td>` : '';
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>New Bowman Construction Quote Request</title></head>
<body style="margin:0;padding:0;background:#edf5f9;color:#173d54;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#edf5f9" style="background:#edf5f9;">
    <tr><td align="center" style="padding:24px 12px;">
      <!--[if mso]><table role="presentation" width="600" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="max-width:600px;background:#ffffff;border:1px solid #dcecf4;">
        <tr><td bgcolor="#326d90" style="padding:17px 24px;background:#326d90;border-top:5px solid #ae8439;">
          <table role="presentation" cellspacing="0" cellpadding="0"><tr>${logo}<td valign="middle" style="color:#ffffff;font-size:20px;line-height:1.2;font-weight:bold;">Bowman Construction</td></tr></table>
        </td></tr>
        <tr><td style="padding:26px 24px 24px;">
          <h1 style="margin:0 0 18px;color:#173d54;font-size:30px;line-height:1.15;">New quote request</h1>
          <table aria-label="Quote request information" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;border-top:1px solid #dcecf4;">${rows}</table>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:22px;table-layout:fixed;">
            <tr><td bgcolor="#edf5f9" style="padding:16px 18px;background:#edf5f9;border-left:3px solid #ae8439;">
              <h2 style="margin:0 0 8px;color:#173d54;font-size:17px;line-height:1.3;">Project details</h2>
              <p style="margin:0;color:#173d54;font-size:15px;line-height:1.6;overflow-wrap:anywhere;word-break:break-word;">${escapeHtml(inquiry.project).replace(/\r\n?|\n/g, '<br>')}</p>
            </td></tr>
          </table>
          <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:22px;"><tr><td bgcolor="#173d54" style="background:#173d54;border-radius:4px;">
            <a href="${escapeHtml(replyHref)}" style="display:inline-block;padding:12px 18px;border:1px solid #173d54;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none;">${emailReply ? 'Reply by email' : 'Call this lead'}</a>
          </td></tr></table>
        </td></tr>
        <tr><td bgcolor="#f4f8fa" style="padding:13px 24px;background:#f4f8fa;border-top:1px solid #dcecf4;color:#355c72;font-size:12px;line-height:1.5;">Submitted through the Bowman Construction website.</td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`;
  return { text, html };
}

export async function deliverInquiry(config: NonNullable<ReturnType<typeof readInquiryMailConfig>>, inquiry: Inquiry) {
  const { text, html } = createInquiryEmail(inquiry);

  const response = await fetch('https://api.smtp.com/v4/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-SMTPCOM-API': config.apiKey,
    },
    body: JSON.stringify({
      channel: config.channel,
      recipients: {
        to: [{ address: config.to }],
        ...(config.bcc ? { bcc: [{ address: config.bcc }] } : {}),
      },
      originator: {
        from: { name: 'Bowman Construction', address: config.from },
        ...(isEmail(inquiry.replyTo) ? { reply_to: { address: inquiry.replyTo } } : {}),
      },
      subject: 'New Bowman Construction Quote Request',
      body: { parts: [
        { type: 'text/plain', charset: 'UTF-8', content: text },
        { type: 'text/html', charset: 'UTF-8', content: html },
      ] },
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) return { accepted: false, providerStatus: response.status };
  const result: unknown = await response.json();
  return { accepted: wasAccepted(result), providerStatus: response.status };
}
