# قربانی بکنگ سسٹم — سیٹ اپ گائیڈ
# Qurbani Booking System — Complete Setup Guide

---

## 📁 فائلیں | Files

```
qurbani-booking/
├── index.html              ← Main booking form (share this link)
├── google-apps-script.js   ← Paste into Google Apps Script
└── SETUP.md                ← This guide
```

---

## 🚀 STEP 1 — Host the Form (index.html)

You have **3 options** to share the form via link:

### Option A: GitHub Pages (Free, Recommended)
1. Create a free account at https://github.com
2. Create a new repository (e.g., `qurbani-form`)
3. Upload `index.html` to the repository
4. Go to **Settings → Pages → Source: main branch → /root**
5. Your shareable URL: `https://YOUR-USERNAME.github.io/qurbani-form/`

### Option B: Netlify Drop (Fastest — 30 seconds)
1. Go to https://app.netlify.com/drop
2. Drag and drop the `index.html` file
3. You get an instant shareable URL like: `https://amazing-name-123.netlify.app`

### Option C: Google Drive (Simplest)
1. Upload `index.html` to Google Drive
2. Right-click → Share → Anyone with link
3. Open the file URL in browser (note: some browsers block scripts from Drive)

---

## 🔗 STEP 2 — Google Sheets Integration

### 2A. Create the Apps Script
1. Go to https://script.google.com
2. Click **New Project**
3. Delete all existing code
4. Open `google-apps-script.js` and copy ALL the code
5. Paste it into the Apps Script editor
6. Click **Save** (Ctrl+S), name it "Qurbani Booking Script"

### 2B. Deploy as Web App
1. Click **Deploy → New Deployment**
2. Click the gear icon ⚙️ next to "Type" → Select **Web App**
3. Fill in:
   - Description: `Qurbani Booking v1`
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. Click **Authorize access** → Allow permissions
6. **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/XXXXX/exec`)

### 2C. Connect to the Form
1. Open `index.html` in a text editor
2. Find this line near the top of the `<script>` section:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` with your Web App URL
4. Save the file and re-upload to your hosting

### 2D. Test the Connection
1. In Apps Script, find the `testFunction()` function
2. Select it from the dropdown and click **Run ▶**
3. Check your Google Drive — you should see a new spreadsheet called "قربانی بکنگ ۱۴۴۶"
4. The sheet will have headers and one test row

---

## 📊 Google Sheet Structure

The sheet will auto-create with these columns (right-to-left Urdu):

| بکنگ نمبر | تاریخ | پورا نام | عید کا دن | وقت | حصوں کی تعداد | ادائیگی | وقف / اپنے لیے | اندراج کا وقت |
|-----------|-------|---------|-----------|-----|--------------|---------|----------------|---------------|
| QB-123456 | 2025-06-06 | محمد علی | پہلا دن | صبح ۶ تا ۹ | 2 | مکمل ادائیگی | اپنے لیے | ... |

---

## 📄 PDF Slip — How It Works

- After every form submission, a **PDF slip is generated in the browser** (no server needed)
- The PDF is styled with Islamic green/gold design and includes all booking details
- The file is auto-named: `Qurbani_Slip_QB-123456.pdf`
- Users can **WhatsApp/email** this PDF as confirmation

---

## 📱 Sharing with Multiple Users

Once hosted, simply share the URL:
- Via WhatsApp group
- Via SMS
- Print as QR code at https://www.qr-code-generator.com/

Multiple people can submit simultaneously — each gets their own unique booking reference.

---

## 🔧 Customization

### Change Eid Day Options
In `index.html`, find the `fieldEidDay` select element and edit the `<option>` values.

### Change Time Slots  
Find the `fieldTime` select and edit options.

### Add Your Organization Name
In the header section of `index.html`, change:
```html
<h1>قربانی بکنگ فارم</h1>
<div class="header-sub">۱۴۴۶ ہجری — عید الاضحیٰ</div>
```

### Use Existing Google Sheet
In `google-apps-script.js`, set:
```javascript
const SHEET_ID = 'your-sheet-id-here';
```
The Sheet ID is found in the URL: `https://docs.google.com/spreadsheets/d/SHEET_ID/edit`

---

## ❓ Troubleshooting

**Form submits but Sheets not updating:**
- Verify the Web App URL is correctly pasted in `index.html`
- Re-deploy the Apps Script (Deploy → Manage Deployments → Edit → New Version)
- Check Apps Script execution logs (View → Executions)

**PDF doesn't download:**
- Ensure you're using a modern browser (Chrome, Firefox, Safari)
- Check browser pop-up blocker settings

**Urdu text not rendering:**
- Ensure internet connection (loads Google Fonts)
- Try a different browser

---

## 💡 Tips for Production Use

1. **Test thoroughly** before sharing — submit 2-3 test entries
2. **Bookmark** the Google Sheet for quick access to bookings
3. **Set up Sheet notifications**: In Google Sheets → Tools → Notification rules → "Any changes are made"
4. **Export to Excel** anytime: Google Sheets → File → Download → .xlsx

---

جزاک اللہ خیراً | May Allah accept your Qurbani 🌿
