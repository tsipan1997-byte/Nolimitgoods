// Apps Script для Google Таблиці, куди Meta пише заявки з лід-форм.
// Щохвилини бере нові рядки й шле їх на сайт → сайт пересилає в Telegram-чат лідів.
// Встановлення: Розширення → Apps Script → вставити цей код → запустити setup() один раз.

const ENDPOINT = 'https://www.nolimitgoods.com/api/meta-lead';

function setup() {
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sendNewLeads').timeBased().everyMinutes(1).create();
  // Уже наявні рядки не шлемо — тільки нові після встановлення
  const props = PropertiesService.getScriptProperties();
  SpreadsheetApp.getActiveSpreadsheet().getSheets().forEach((sh) => {
    props.setProperty('last_' + sh.getSheetId(), String(sh.getLastRow()));
  });
}

function sendNewLeads() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const props = PropertiesService.getScriptProperties();
    SpreadsheetApp.getActiveSpreadsheet().getSheets().forEach((sh) => {
      const key = 'last_' + sh.getSheetId();
      const last = Number(props.getProperty(key) || 1);
      const lastRow = sh.getLastRow();
      if (lastRow <= last) return;

      const width = sh.getLastColumn();
      const headers = sh.getRange(1, 1, 1, width).getValues()[0].map(String);
      const rows = sh.getRange(last + 1, 1, lastRow - last, width).getValues();
      const leads = rows.map((r) => {
        const o = {};
        headers.forEach((h, i) => { if (h) o[h] = r[i] instanceof Date ? r[i].toISOString() : String(r[i]); });
        return o;
      });

      const res = UrlFetchApp.fetch(ENDPOINT, {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify({ leads: leads }),
        muteHttpExceptions: true,
      });
      if (res.getResponseCode() === 200) props.setProperty(key, String(lastRow));
    });
  } finally {
    lock.releaseLock();
  }
}
