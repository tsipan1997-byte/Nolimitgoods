export const dynamic = 'force-dynamic';
export const maxDuration = 15;

import { NextResponse } from 'next/server';
import { leadChatIds } from '@/lib/lead-recipients';

// ============================================================================
// ЗАЯВКИ З ЛІД-ФОРМ META → TELEGRAM
// Meta пише кожну заявку з миттєвої форми в Google Таблицю (інтеграція в
// Leads Center). Скрипт Apps Script у тій таблиці (marketing/meta-leads-to-telegram.gs)
// щохвилини шле нові рядки сюди, а ми пересилаємо їх у чат лідів.
// Ключів немає: приймаємо тільки рядок із телефоном, решту відкидаємо.
// ============================================================================

const MAX_FIELDS = 30;
const MAX_VALUE = 500;

function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Службові колонки, які Meta додає в таблицю — у повідомлення не потрібні
const SKIP = /^(id|ad_id|adset_id|campaign_id|form_id|is_organic|platform|lead_status|inbox_url)$/i;


function phoneDigits(raw: string): string {
  return raw.replace(/[^0-9]/g, '');
}

export async function POST(request: Request) {
  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad_json' }, { status: 400 });
  }

  const rows: Record<string, unknown>[] = Array.isArray(body?.leads) ? body.leads.slice(0, 20) : [];
  if (!rows.length) return NextResponse.json({ error: 'no_leads' }, { status: 400 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatIds = leadChatIds();
  if (!token || !chatIds.length) return NextResponse.json({ error: 'telegram_not_configured' }, { status: 500 });

  let sent = 0;
  for (const row of rows) {
    if (!row || typeof row !== 'object') continue;
    const entries = Object.entries(row)
      .slice(0, MAX_FIELDS)
      .map(([k, v]) => [String(k).trim(), String(v ?? '').trim().slice(0, MAX_VALUE)] as const)
      .filter(([, v]) => v.length > 0);

    const get = (key: string) => entries.find(([k]) => k.toLowerCase() === key)?.[1] || '';
    const phone = get('phone_number').replace(/^p:/, '');
    const digits = phoneDigits(phone);
    if (digits.length < 9 || digits.length > 15) continue; // не лід, а сміття

    const isParts = /запчаст/i.test(get('form_name') + get('campaign_name'));
    const known = ['full_name', 'phone_number', 'email', 'form_name', 'ad_name', 'campaign_name', 'created_time'];

    const answers = entries
      .filter(([k]) => !known.includes(k.toLowerCase()) && !SKIP.test(k) && !/_name$/i.test(k))
      .map(([k, v]) => `❓ <b>${esc(k.replace(/_/g, ' '))}</b>\n${esc(v.replace(/_/g, ' '))}`);

    const lines = [
      `🆕 <b>${isParts ? 'ЗАПЧАСТИНИ' : 'СПЕЦТЕХНІКА'} — заявка з лід-форми Meta</b>`,
      '━━━━━━━━━━━━━━━━━━━━',
      get('full_name') ? `👤 Імʼя: ${esc(get('full_name'))}` : '',
      `📞 Телефон: <code>${esc(phone)}</code>`,
      get('email') ? `✉️ Email: ${esc(get('email'))}` : '',
      answers.length ? '\n' + answers.join('\n') : '',
      '',
      [get('ad_name'), get('form_name')].filter(Boolean).length
        ? `<i>${esc([get('ad_name'), get('form_name')].filter(Boolean).join(' · '))}</i>`
        : '',
      get('created_time') ? `<i>${esc(get('created_time'))}</i>` : '',
    ].filter((l) => l !== '');

    let delivered = false;
    for (const chatId of chatIds) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
        reply_markup: { inline_keyboard: [[{ text: '💬 WhatsApp', url: `https://wa.me/${digits}` }]] },
      }),
    });
    if (res.ok) delivered = true;
    else console.error('meta-lead telegram error', await res.text());
    }
    if (delivered) sent++;
  }

  return NextResponse.json({ ok: true, sent });
}
