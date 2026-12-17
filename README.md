# Yashwanth B S — Data & AI Portfolio

A responsive React portfolio with an aurora glass design, accessible mobile navigation, project illustrations, a generated PDF resume, and a Google Apps Script contact form.

## Run locally

From this folder, start a static server (for example, with the VS Code Live Server extension), or use Python:

```powershell
python -m http.server 4173
```

Open `http://localhost:4173`. React, Framer Motion, Lucide icons, Tailwind utilities, and the PDF generator load from their public CDNs, so an internet connection is needed. There is no build step.

## Connect contact messages to Google Sheets, email, and Excel

The form cannot write directly to a visitor's local Excel file. The included Apps Script appends each submission to a Google Sheet and emails `yashwanthmicky630@gmail.com`; Google Drive for desktop can then sync that sheet to the laptop.

1. Create a Google spreadsheet named **Portfolio Messages**.
2. In that spreadsheet, open **Extensions → Apps Script** and replace the editor contents with [`apps-script/Code.gs`](./apps-script/Code.gs).
3. Save the script. Choose **Deploy → New deployment → Web app**, set **Execute as** to *Me*, and set access to *Anyone*. Deploy and authorize spreadsheet and email access when Google prompts.
4. Copy the deployed Web App URL (it ends in `/exec`). Replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` in `app.js` (`GOOGLE_SCRIPT_URL`) with that URL.
5. Put the spreadsheet in a folder synced by Google Drive for desktop. On each submission, the script appends a row to the Google Sheet and creates or refreshes `Portfolio Messages.xlsx` in the same Drive folder, so the Excel copy can sync to the laptop.

Each submission adds a new row with Date and Time, Full Name, Email Address, Subject, and Message; earlier sheet rows are never overwritten. The Excel file is a refreshed snapshot of the complete sheet. If the placeholder URL has not been replaced, the form will display a setup error instead of claiming the message was sent. The script needs permission to use Sheets, Drive, URL Fetch, and Gmail; if an Excel export or notification fails after a message is saved, the form reports the partial failure without suggesting the message was lost.

## Resume

The **Download Resume** buttons generate a PDF in the browser using only the supplied education, skills, projects, and contact details. No work history, certifications, or project links are claimed.
