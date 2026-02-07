// Google Apps Script for Contact Form (Fixed Version)
// Deploy as Web App: Deploy → New Deployment → Web App
// Copy this entire code and paste into Apps Script editor

function doGet(e) {
  return HtmlService.createHtmlOutput("Contact Form API is running. Use POST requests to submit data.");
}

function doPost(e) {
  try {
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    var name = data.name;
    var email = data.email;
    var message = data.message;
    
    // Validate required fields
    if (!name || !email || !message) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: "Missing required fields"
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Contacts");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Contacts");
    }
    
    // Set headers if sheet is new
    if (sheet.getLastRow() === 0) {
      sheet.getRange("A1:D1").setValues([["Name", "Email", "Message", "Timestamp"]])
           .setFontWeight("bold")
           .setBackground("#f0f0f0");
    }
    
    // Add new row with form data
    sheet.appendRow([
      name,
      email,
      message,
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    ]);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, 4);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Data saved successfully!"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log(error);
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: "Error: " + error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Function to set up the spreadsheet (run this once)
function setupSpreadsheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Contacts");
  sheet.getRange("A1:D1").setValues([["Name", "Email", "Message", "Timestamp"]])
       .setFontWeight("bold")
       .setBackground("#f0f0f0");
  
  // Format the timestamp column
  sheet.getRange("D:D").setNumberFormat("dd/mm/yyyy hh:mm:ss");
  
  // Set column widths
  sheet.setColumnWidths(1, 4, [200, 250, 400, 200]);
  
  SpreadsheetApp.getUi().alert("Contact sheet setup complete!");
}

// Test function (optional)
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
