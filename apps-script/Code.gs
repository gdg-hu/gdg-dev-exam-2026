/**
 * GDGoC Development Department Test — Google Apps Script Backend
 * ─────────────────────────────────────────────────────────────────
 * This script receives submissions and saves them to Google Sheets.
 * Deploy as a Web App (anyone can access) and paste the URL into App.js
 */

const SHEET_NAME = "Submissions";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    // Create sheet + headers if first time
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "Timestamp", "Name", "Email", "University", "Major",
        "Year", "GitHub", "Field", "MCQ Score", "MCQ Total",
        "Open Answers (JSON)", "Graded Answers (JSON)"
      ]);
      // Style the header row
      sheet.getRange(1, 1, 1, 12).setBackground("#0d47a1").setFontColor("#ffffff").setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || "",
      data.email || "",
      data.university || "",
      data.major || "",
      data.year || "",
      data.github || "",
      data.fieldLabel || data.field || "",
      data.mcqScore || 0,
      data.mcqTotal || 0,
      data.openAnswers || "{}",
      data.gradedAnswers || "{}",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test GET to verify deployment
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "GDGoC Test API is running ✓" }))
    .setMimeType(ContentService.MimeType.JSON);
}
