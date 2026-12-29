// SK Kennel Club: keeps the website's feedback and "How did you hear about us?" answers in a Google Sheet.
//
// Setup, once, signed in with the club's Google account:
//  1. Make a new Google Sheet. Open Extensions > Apps Script, replace the code there with this file, and save.
//  2. Click Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy, then allow access.
//  3. Copy the web app URL (it ends in /exec) into SHEET_URL in index.html, then publish the site again.
// The sheet gets three tabs: "Heard about us" (one row per phone), "Feedback", and "Count" (totals per source).
// The website sends only these answers. Names are only there if a visitor types one into the feedback box.

const TABS = {
  source: {name: 'Heard about us', head: ['When', 'Heard about us']},
  feedback: {name: 'Feedback', head: ['When', 'Paws', 'What could be better', 'Name', 'Heard about us']}
};

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (!TABS[p.kind]) return ContentService.createTextOutput('unknown');
  const row = p.kind === 'source'
    ? [new Date(), clean_(p.source, 40)]
    : [new Date(), paws_(p.rating), clean_(p.text, 600), clean_(p.name, 60), clean_(p.source, 40)];
  if (row.slice(1).every(v => v === '')) return ContentService.createTextOutput('empty');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    setup();
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS[p.kind].name).appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

// Opening the web app URL in a browser shows this, so you can check that it is live.
function doGet() {
  return ContentService.createTextOutput('SK Kennel Club answers sheet is working.');
}

// Makes the tabs if they are missing. Runs by itself; you can also run it once from the editor.
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(k => {
    if (book.getSheetByName(TABS[k].name)) return;
    const sh = book.insertSheet(TABS[k].name);
    sh.appendRow(TABS[k].head);
    sh.setFrozenRows(1);
  });
  if (!book.getSheetByName('Count')) {
    const c = book.insertSheet('Count');
    c.getRange('A1').setFormula("=QUERY('Heard about us'!A:B, \"select B, count(A) where B <> '' group by B order by count(A) desc label B 'All time', count(A) 'People'\", 1)");
    c.getRange('D1').setFormula("=QUERY('Heard about us'!A:B, \"select B, count(A) where B <> '' and toDate(A) >= date '\" & TEXT(EOMONTH(TODAY(), -1) + 1, \"yyyy-mm-dd\") & \"' group by B order by count(A) desc label B 'This month', count(A) 'People'\", 1)");
  }
}

// Short, single-line text. A leading = + - or @ is kept as text, so nobody can slip a formula into the sheet.
function clean_(v, max) {
  const s = String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function paws_(r) {
  const n = parseInt(r, 10);
  return n >= 1 && n <= 5 ? n : '';
}
