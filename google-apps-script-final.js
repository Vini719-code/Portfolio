// FINAL WORKING VERSION - Copy this to Apps Script Editor
// Delete everything in Apps Script and paste this code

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
    
    // Log for debugging
    Logger.log("Received data: " + JSON.stringify(data));
    
    // Validate required fields
    if (!name || !email || !message) {
      Logger.log("Missing required fields");
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: "Missing required fields"
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Contacts");
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Contacts");
      Logger.log("Created new Contacts sheet");
    }
    
    // Set headers if sheet is new
    if (sheet.getLastRow() === 0) {
      sheet.getRange("A1:D1").setValues([["Name", "Email", "Message", "Timestamp"]])
           .setFontWeight("bold")
           .setBackground("#f0f0f0");
      Logger.log("Set headers for new sheet");
    }
    
    // Add new row with form data
    sheet.appendRow([
      name,
      email,
      message,
      new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    ]);
    
    Logger.log("Data added successfully");
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, 4);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Data saved successfully!"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log("Error: " + error.toString());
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
