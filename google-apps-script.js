// ═══════════════════════════════════════════════════════════════════
// قربانی بکنگ سسٹم — Google Apps Script
// ═══════════════════════════════════════════════════════════════════
// HOW TO DEPLOY:
// 1. Go to https://script.google.com → New Project
// 2. Paste this entire file
// 3. Save (Ctrl+S), then click Deploy → New Deployment
// 4. Type: Web App | Execute As: Me | Who has access: Anyone
// 5. Click Deploy → Copy the Web App URL
// 6. Paste URL into index.html (GOOGLE_SCRIPT_URL variable)
// ═══════════════════════════════════════════════════════════════════

// ── CONFIGURATION ──
// Either:
//   a) Leave SHEET_ID empty and the script auto-creates a new sheet, OR
//   b) Paste your own Google Sheet ID here (from the URL: /spreadsheets/d/SHEET_ID/edit)
const SHEET_ID = '';
const SHEET_NAME = 'قربانی بکنگ';

// ── Column headers in Urdu ──
const HEADERS = [
  'بکنگ نمبر',      // Booking Ref
  'تاریخ',          // Date
  'پورا نام',        // Full Name
  'عید کا دن',       // Eid Day
  'وقت',            // Time
  'حصوں کی تعداد',   // No. of Shares
  'ادائیگی',         // Payment
  'وقف / اپنے لیے',  // Waqf/Himself
  'اندراج کا وقت',   // Timestamp
];

// ══════════════════════════════════════════════
// doPost — receives form submission
// ══════════════════════════════════════════════
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();
    appendRow(sheet, data);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', ref: data.bookingRef }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ══════════════════════════════════════════════
// doGet — health check (visit URL in browser)
// ══════════════════════════════════════════════
function doGet(e) {
  return ContentService
    .createTextOutput('✅ قربانی بکنگ اسکرپٹ چل رہا ہے | Script is running OK')
    .setMimeType(ContentService.MimeType.TEXT);
}

// ══════════════════════════════════════════════
// getOrCreateSheet
// ══════════════════════════════════════════════
function getOrCreateSheet() {
  let spreadsheet;

  if (SHEET_ID && SHEET_ID.trim() !== '') {
    spreadsheet = SpreadsheetApp.openById(SHEET_ID.trim());
  } else {
    // Look for existing sheet in Drive, create if not found
    const files = DriveApp.getFilesByName('قربانی بکنگ ۱۴۴۶');
    if (files.hasNext()) {
      spreadsheet = SpreadsheetApp.open(files.next());
    } else {
      spreadsheet = SpreadsheetApp.create('قربانی بکنگ ۱۴۴۶');
      Logger.log('Created new spreadsheet: ' + spreadsheet.getId());
    }
  }

  // Get or create the named sheet tab
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    setupHeaders(sheet);
  } else if (sheet.getLastRow() === 0) {
    setupHeaders(sheet);
  }

  return sheet;
}

// ══════════════════════════════════════════════
// setupHeaders — format and add headers
// ══════════════════════════════════════════════
function setupHeaders(sheet) {
  sheet.appendRow(HEADERS);

  // Style header row
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setBackground('#1a4731');
  headerRange.setFontColor('#ffffff');
  headerRange.setFontWeight('bold');
  headerRange.setFontSize(12);
  headerRange.setHorizontalAlignment('center');
  headerRange.setVerticalAlignment('middle');
  headerRange.setWrap(true);

  // Row height
  sheet.setRowHeight(1, 45);

  // Column widths (approximate)
  sheet.setColumnWidth(1, 120);  // Booking ref
  sheet.setColumnWidth(2, 110);  // Date
  sheet.setColumnWidth(3, 160);  // Name
  sheet.setColumnWidth(4, 110);  // Eid day
  sheet.setColumnWidth(5, 130);  // Time
  sheet.setColumnWidth(6, 100);  // Shares
  sheet.setColumnWidth(7, 120);  // Payment
  sheet.setColumnWidth(8, 130);  // Waqf
  sheet.setColumnWidth(9, 180);  // Timestamp

  // Freeze header row
  sheet.setFrozenRows(1);

  // Right-to-left direction (for Urdu)
  sheet.setRightToLeft(true);

  Logger.log('Headers set up on sheet: ' + sheet.getName());
}

// ══════════════════════════════════════════════
// appendRow — add a booking entry
// ══════════════════════════════════════════════
function appendRow(sheet, data) {
  const row = [
    data.bookingRef   || '',
    data.date         || '',
    data.name         || '',
    data.eidDay       || '',
    data.time         || '',
    data.shares       || '',
    data.payment      || '',
    data.waqf         || '',
    data.timestamp    || new Date().toLocaleString('ur-PK'),
  ];

  sheet.appendRow(row);

  // Style the new data row
  const lastRow = sheet.getLastRow();
  const rowRange = sheet.getRange(lastRow, 1, 1, HEADERS.length);
  rowRange.setHorizontalAlignment('center');
  rowRange.setVerticalAlignment('middle');
  rowRange.setBorder(true, true, true, true, true, true, '#d4b483', SpreadsheetApp.BorderStyle.SOLID);

  // Alternate row colors
  if (lastRow % 2 === 0) {
    rowRange.setBackground('#f5eed8');
  } else {
    rowRange.setBackground('#ffffff');
  }

  sheet.setRowHeight(lastRow, 38);

  Logger.log('Row appended: ' + JSON.stringify(data));
}

// ══════════════════════════════════════════════
// testFunction — run this manually to verify
// ══════════════════════════════════════════════
function testFunction() {
  const testData = {
    bookingRef: 'QB-TEST01',
    date: '2025-06-06',
    name: 'ٹیسٹ صارف',
    eidDay: 'پہلا دن',
    time: 'صبح ۶ تا ۹',
    shares: '2',
    payment: 'مکمل ادائیگی',
    waqf: 'اپنے لیے',
    timestamp: new Date().toLocaleString()
  };

  const sheet = getOrCreateSheet();
  appendRow(sheet, testData);
  Logger.log('✅ Test row added successfully!');
  Logger.log('Spreadsheet URL: ' + SpreadsheetApp.getActiveSpreadsheet()?.getUrl() || 'Check Drive for قربانی بکنگ ۱۴۴۶');
}
