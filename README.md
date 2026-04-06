# GDGoC Dev Test — Deployment Guide
## Everything is FREE. No credit card. No servers.

---

## Overview
- **Frontend:** React app → deployed on GitHub Pages (free)
- **Backend/Database:** Google Apps Script + Google Sheets (free)

---

## Step 1 — Set Up Your Google Sheets Backend

1. Go to [Google Sheets](https://sheets.google.com) and create a **new spreadsheet**.
   - Name it: `GDGoC Dev Test Submissions 2025`

2. Go to **Extensions → Apps Script**

3. Delete everything in the editor and paste the entire contents of `apps-script/Code.gs`

4. Click **Save** (💾)

5. Click **Deploy → New Deployment**
   - Type: **Web App**
   - Description: `GDGoC Test Backend`
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**

6. **Copy the Web App URL** — it looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

7. Open `src/App.js` and replace:
   ```js
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';
   ```
   with your copied URL.

---

## Step 2 — Deploy to GitHub Pages

### First time setup:

```bash
# 1. Install dependencies
npm install

# 2. Open package.json and set your GitHub Pages URL:
#    Change "homepage": "." to:
#    "homepage": "https://YOUR-USERNAME.github.io/gdgoc-dev-test"

# 3. Create a GitHub repo named "gdgoc-dev-test"
#    (Go to github.com → New Repository)

# 4. Initialize git and push
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/gdgoc-dev-test.git
git push -u origin main

# 5. Deploy!
npm run deploy
```

### Your site will be live at:
`https://YOUR-USERNAME.github.io/gdgoc-dev-test`

### Future updates:
```bash
# Make your changes, then just run:
npm run deploy
```

---

## Step 3 — Share With Applicants

Share the GitHub Pages URL with applicants who passed the first phase.

---

## Viewing Submissions

Open your Google Sheet — every submission appears as a new row with:
- Applicant info (name, email, university, field)
- MCQ Score (auto-calculated)
- JSON of all open answers for manual review
- Timestamp

---

## Customizing

### Change the passing grade display:
Edit `src/App.js` → `LandingScreen` component

### Add/remove questions:
Edit `src/questions.js`

### Update the Apps Script URL:
Edit `src/App.js` → `APPS_SCRIPT_URL` constant

---

## Tech Stack
| Layer | Tool | Cost |
|-------|------|------|
| Frontend | React | Free |
| Hosting | GitHub Pages | Free |
| Database | Google Sheets | Free |
| Backend | Google Apps Script | Free |
| **Total** | | **$0** |
