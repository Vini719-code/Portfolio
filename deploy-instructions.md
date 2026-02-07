# Google Apps Script Deployment Instructions

## Step 1: Create Google Sheet
1. [Google Sheets](https://sheets.new.com) में new spreadsheet बनाएं
2. Name दें: "Portfolio Contacts"
3. Sheet name रखें: "Contacts"

## Step 2: Open Apps Script
1. Google Sheet में `Extensions` → `Apps Script` पर क्लिक करें
2. Delete करें default code
3. Copy करें `google-apps-script.js` file का content और paste करें

## Step 3: Deploy as Web App
1. Apps Script editor में:
   - `Deploy` → `New Deployment` क्लिक करें
   - Select type: `Web app`
   - Description: "Contact Form API"
   - Execute as: `Me` (your email)
   - Who has access: `Anyone` (या `Anyone with Google account`)
   - `Deploy` button दबाएं

2. **Authorization**:
   - `Authorize access` क्लि�क करें
   - अपना Google account select करें
   - `Advanced` → `Go to (unsafe)` पर क्लिक करें
   - `Allow` दबाएं

3. **Copy Web App URL**:
   - Deployment details में Web app URL copy करें
   - यह URL आपकी API endpoint होगी

## Step 4: Update React Contact Form
Contact.jsx में API URL update करें:

```javascript
// Line 28 में URL replace करें
const response = await fetch('YOUR_WEB_APP_URL_HERE', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(formData),
});
```

## Step 5: Test
1. React app start करें: `npm run dev`
2. Contact form fill करें
3. Google Sheet check करें - data automatically add होगा

## Security Notes
- Production में `Anyone with Google account` choose करें
- Regularly monitor usage in Apps Script dashboard
- Rate limiting add करने के लिए additional code लिख सकते हैं

## Troubleshooting
- **CORS Error**: Web app URL सही है क्या check करें
- **Permission Error**: Deployment settings check करें
- **No Data**: Apps Script logs check करें (`Executions` tab)
