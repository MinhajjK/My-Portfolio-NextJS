// The two emails a project enquiry sends: one to Minhaj, one confirmation to the sender.

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  needs: string[];
  message: string;
};

const escape = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const row = (label: string, value: string) =>
  `<tr><td style="padding:6px 16px 6px 0;color:#74505c;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;color:#22091a">${value}</td></tr>`;

export function enquiryEmail(e: Enquiry, reference: string) {
  const needs = e.needs.length ? e.needs.join(', ') : 'Not sure yet';
  const subject = `New project enquiry ${reference}: ${e.name}`;
  const text = [
    `New project enquiry ${reference}`,
    '',
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Company: ${e.company || '-'}`,
    `Needs: ${needs}`,
    '',
    e.message,
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55">
<p style="margin:0 0 16px;font-size:18px;font-weight:bold;color:#22091a">New project enquiry ${reference}</p>
<table style="border-collapse:collapse">
${row('Name', escape(e.name))}
${row('Email', `<a href="mailto:${escape(e.email)}">${escape(e.email)}</a>`)}
${row('Company', escape(e.company || '-'))}
${row('Needs', escape(needs))}
</table>
<p style="margin:20px 0 0;white-space:pre-wrap;color:#22091a">${escape(
    e.message
  )}</p>
</div>`;
  return { subject, text, html };
}

// Deliberately carries none of the sender's own text, so the form can't be used to send
// arbitrary content to someone else's address.
export function confirmationEmail(reference: string) {
  const subject = `Thanks, your enquiry reached me (${reference})`;
  const text = [
    'Hi,',
    '',
    `Thanks for getting in touch. Your project enquiry reached me, reference ${reference}.`,
    'I will reply to this address.',
    '',
    'Minhaj Khalil',
    'Full-stack engineer',
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#22091a">
<p>Hi,</p>
<p>Thanks for getting in touch. Your project enquiry reached me, reference <strong>${reference}</strong>.</p>
<p>I will reply to this address.</p>
<p style="margin-top:24px">Minhaj Khalil<br><span style="color:#74505c">Full-stack engineer</span></p>
</div>`;
  return { subject, text, html };
}
