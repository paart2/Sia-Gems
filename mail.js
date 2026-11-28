import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { fileURLToPath } from 'node:url';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)), quiet: true });

export const mailbox = /^[^\s@<>,;:"()\\]+@[^\s@<>,;:"()\\]+\.[^\s@<>,;:"()\\]+$/;
const host = process.env.SMTP_HOST?.trim();
const port = Number(process.env.SMTP_PORT || 587);
const user = process.env.SMTP_USER?.trim();
const password = /^smtp\.gmail\.com$/i.test(host || '') ? process.env.SMTP_PASS?.replace(/\s/g, '') : process.env.SMTP_PASS;
export const sender = process.env.ENQUIRY_FROM?.trim();
export const recipient = process.env.ENQUIRY_TO?.trim() || 'info@siagems.com';
const needsAuth = Boolean(user || /^smtp\.gmail\.com$/i.test(host || ''));
const connectionReady = Boolean(host && Number.isInteger(port) && port > 0 && port <= 65535);

export function makeTransport({ connectionOnly = false } = {}) {
  if (!connectionReady || (!connectionOnly && (!mailbox.test(sender || '') || !mailbox.test(recipient) || (needsAuth && (!user || !password))))) return null;
  return nodemailer.createTransport({
    host, port, secure: process.env.SMTP_SECURE === 'true',
    auth: !connectionOnly && needsAuth ? { user, pass: password } : undefined,
    requireTLS: !connectionOnly && needsAuth && process.env.SMTP_SECURE !== 'true',
    connectionTimeout: 9000, greetingTimeout: 9000, socketTimeout: 12000,
  });
}

const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export function formatEnquiry({ title, rows, productUrl }) {
  const htmlRows = rows.map(([label, value]) => {
    const escaped = escapeHtml(value);
    const content = label === 'Product page' && value === productUrl
      ? '<a style="color:#6e4c32" href="' + escaped + '">View the piece in the catalogue</a>'
      : escaped.replace(/\r\n|\r|\n/g, '<br>');
    return '<tr><th scope="row" align="left" valign="top" style="padding:12px;color:#695949;border-bottom:1px solid #e5dace;font-weight:600">' +
      escapeHtml(label) + '</th><td valign="top" style="padding:12px;color:#2d241d;border-bottom:1px solid #e5dace;overflow-wrap:anywhere">' + content + '</td></tr>';
  }).join('');
  return {
    text: [title, ...rows.map(([label, value]) => label + ': ' + value)].join('\n\n'),
    html: '<!doctype html><html lang="en"><body style="margin:0;background:#f1e9dd;color:#2d241d;font:15px/1.5 Arial,sans-serif">' +
      '<table role="presentation" width="100%" cellspacing="0" cellpadding="18"><tr><td align="center">' +
      '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:650px;background:#fffaf3">' +
      '<tr><td style="padding:25px 22px;background:#3d2b21;color:#fff5df"><p style="margin:0 0 8px;letter-spacing:.2em;font-size:12px">SIA GEMS</p>' +
      '<h1 style="margin:0;font:normal 28px Georgia,serif">' + escapeHtml(title) + '</h1></td></tr>' +
      '<tr><td style="padding:12px"><table width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed">' +
      '<colgroup><col width="35%"><col width="65%"></colgroup>' + htmlRows + '</table></td></tr>' +
      '<tr><td style="padding:14px 22px 22px;color:#695949;font-size:13px">Reply to this email to contact the customer.</td></tr>' +
      '</table></td></tr></table></body></html>',
  };
}

