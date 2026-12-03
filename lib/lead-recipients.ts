// Кому в Telegram приходять заявки з форм сайту.
// TELEGRAM_CHAT_ID — основний чат (Іван).
// TELEGRAM_LEADS_EXTRA_CHAT_IDS — додаткові отримувачі заявок через кому (наприклад, Дмитро).
// Звіти з собівартістю і прибутком (rfq, пошук деталей) сюди НЕ йдуть — тільки в основний чат.

export function leadChatIds(): string[] {
  const main = (process.env.TELEGRAM_CHAT_ID || '').trim();
  const extra = (process.env.TELEGRAM_LEADS_EXTRA_CHAT_IDS || '')
    .split(',')
    .map((s: string) => s.trim())
    .filter(Boolean) as string[];
  return Array.from(new Set([main, ...extra].filter(Boolean)));
}
