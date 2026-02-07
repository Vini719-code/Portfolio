// CORRECTED Google Apps Script for Contact Form
// This version handles JSON data properly

const SHEET_ID = "1dhOBDHlFSY5vtu35uSKkRKV3COFnYAITr5ukyMzsGyk";
const SHEET_NAME = "Sheet1";

function doGet(e) {
  return HtmlService.createHtmlOutput("Contact Form API is running");
}

function doPost(e) {
  try {
    // Parse JSON data from request body
    const data = JSON.parse(e.postData.contents);
    
    const sheet = SpreadsheetApp
      .openById(SHEET_ID)
      .getSheetByName(SHEET_NAME);

    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Date", "Name", "Email", "Message"]);
    }

    // Add new row with form data
    sheet.appendRow([
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.name || "",
      data.email || "",
      data.message || ""
    ]);

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    Logger.log("Error: " + err.toString());
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function
function testPost() {
  var testData = {
    name: "Test User",
    email: "test@example.com",
    message: "This is a test message"
  };
  
  var mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  return doPost(mockEvent);
}
