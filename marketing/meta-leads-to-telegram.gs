// Apps Script для Google Таблиці, куди Meta пише заявки з лід-форм.
// Щохвилини шукає рядки, яких ще не відправляли (за колонкою id), і шле їх на сайт →
// сайт пересилає в Telegram-чат лідів. Видалення чи сортування рядків нічого не ламає.
// Встановлення: Розширення → Apps Script → вставити цей код → запустити setup() один раз.

const ENDPOINT = 'https://www.nolimitgoods.com/api/meta-lead';
const MAX_REMEMBERED = 2000;

function setup() {
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sendNewLeads').timeBased().everyMinutes(1).create();
  // Уже наявні рядки не шлемо — тільки нові після встановлення
  const ids = [];
  SpreadsheetApp.getActiveSpreadsheet().getSheets().forEach((sh) => {
    readLeads(sh).forEach((l) => ids.push(l.key));
  });
  saveSent(ids);
}

function readLeads(sh) {
  const lastRow = sh.getLastRow();
  const width = sh.getLastColumn();
  if (lastRow < 2 || width < 1) return [];
  const values = sh.getRange(1, 1, lastRow, width).getValues();
  const headers = values[0].map(String);
  const idCol = headers.indexOf('id');
  return values.slice(1).map((r, i) => {
    const o = {};
    headers.forEach((h, j) => { if (h) o[h] = r[j] instanceof Date ? r[j].toISOString() : String(r[j]); });
    const key = idCol >= 0 && r[idCol] ? String(r[idCol]) : sh.getSheetId() + ':' + JSON.stringify(r);
    return { key: key, data: o, empty: r.every((c) => c === '' || c === null) };
  }).filter((l) => !l.empty);
}

function loadSent() {
  const raw = PropertiesService.getScriptProperties().getProperty('sent_ids');
  return raw ? JSON.parse(raw) : [];
}

function saveSent(ids) {
  PropertiesService.getScriptProperties().setProperty('sent_ids', JSON.stringify(ids.slice(-MAX_REMEMBERED)));
}

function sendNewLeads() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const sent = loadSent();
    const seen = new Set(sent);
    const fresh = [];
    SpreadsheetApp.getActiveSpreadsheet().getSheets().forEach((sh) => {
      readLeads(sh).forEach((l) => { if (!seen.has(l.key)) fresh.push(l); });
    });
    if (!fresh.length) return;

    const res = UrlFetchApp.fetch(ENDPOINT, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ leads: fresh.slice(0, 20).map((l) => l.data) }),
      muteHttpExceptions: true,
    });
    if (res.getResponseCode() === 200) {
      fresh.slice(0, 20).forEach((l) => sent.push(l.key));
      saveSent(sent);
    }
  } finally {
    lock.releaseLock();
  }
}
