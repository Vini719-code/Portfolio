# Google Apps Script Troubleshooting Guide

## Common Errors & Solutions

### 1. "Cannot use import statement outside a module"
**Solution**: Use `google-apps-script-fixed.js` instead of the original file
- Apps Script doesn't support ES6 imports
- Use `var` instead of `const/let`
- All functions are global by default

### 2. "Permission denied" during deployment
**Solution**: 
- Click "Advanced" → "Go to (unsafe)"
- This is normal for first-time deployment
- Google is warning that it's your own script

### 3. "CORS error" in React app
**Solution**:
- Check if Web App URL is correct
- Ensure deployment is set to "Anyone" or "Anyone with Google account"
- Redeploy if you made changes to the script

### 4. "No data appears in Google Sheet"
**Solution**:
- Check Apps Script executions: `Executions` tab
- Look for error messages in logs
- Ensure sheet name is exactly "Contacts"

### 5. "Web App URL not working"
**Solution**:
- Redeploy the web app
- Copy the new URL
- Update React component with new URL

## Quick Fix Steps

### Step 1: Replace the Code
1. Delete everything in Apps Script editor
2. Copy entire content from `google-apps-script-fixed.js`
3. Paste and save (Ctrl+S)

### Step 2: Setup Sheet (One Time)
1. In Apps Script editor, select `setupSpreadsheet` function
2. Click `Run` → `setupSpreadsheet`
3. Grant permissions when prompted
4. This creates the "Contacts" sheet with headers

### Step 3: Deploy Web App
1. `Deploy` → `New Deployment`
2. Type: `Web app`
3. Description: "Contact Form API"
4. Execute as: `Me`
5. Who has access: `Anyone`
6. Click `Deploy`
7. Copy the Web App URL

### Step 4: Update React
Replace in `Contact-apps-script.jsx`:
```javascript
// Line 28 - Replace with your actual URL
const response = await fetch('https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec', {
```

## Testing the Setup

### Test Apps Script Directly
1. In Apps Script editor, select `testPost` function
2. Click `Run` → `testPost`
3. Check your Google Sheet for test data

### Test React Form
1. Start React app: `npm run dev`
2. Fill out contact form
3. Check browser console for errors
4. Check Google Sheet for new data

## Final Checklist
- [ ] Used `google-apps-script-fixed.js` (no imports)
- [ ] Ran `setupSpreadsheet` once
- [ ] Deployed as Web App with "Anyone" access
- [ ] Copied Web App URL correctly
- [ ] Updated React component with correct URL
- [ ] Tested form submission

## Still Having Issues?
1. Check Apps Script `Executions` tab for errors
2. Verify Google Sheet sharing settings
3. Ensure React app is calling correct URL
4. Check browser network tab for API calls
