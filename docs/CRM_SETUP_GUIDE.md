# Lead Management & Google Sheets CRM Setup Guide

This guide explains how to connect the website contact form (`/api/leads`) to an **n8n** workflow and **Google Sheets** CRM without exposing any webhook URLs or credentials in frontend code.

---

## 1. Architecture Overview

1. Visitor submits the form on `/contact` or `/contact?intent=demo`.
2. Browser sends a `POST` request to the server-side proxy at `/api/leads` (`api/leads.js`).
3. `/api/leads` enforces:
   - Honeypot & minimum fill-time spam checks
   - IP-based rate limiting (5 requests / 10 minutes per instance)
   - Server-side field validation
   - Short-window duplicate submission prevention
   - Normalizes fields (`leadId`, `status: "New"`, `source`, `enquiryType`, `submittedAt`)
4. `/api/leads` forwards the validated payload to `process.env.N8N_WEBHOOK_URL`.
5. n8n validates the payload, appends a row to Google Sheets, and optionally sends an email notification.

---

## 2. Google Sheets Setup

Create a Google Sheet with a tab named **`Leads`** and the following header row in `A1:K1`:

| Column | Header |
| --- | --- |
| A | `leadId` |
| B | `name` |
| C | `businessName` |
| D | `whatsappNumber` |
| E | `email` |
| F | `serviceRequired` |
| G | `message` |
| H | `enquiryType` |
| I | `source` |
| J | `status` |
| K | `submittedAt` |

Copy the **Spreadsheet ID** from the Google Sheets URL (`https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`).

---

## 3. n8n Workflow Setup

1. Open your n8n instance and import `automation/n8n-lead-crm-workflow.json`.
2. Open the **Append Lead to Google Sheets** node:
   - Connect your Google Sheets OAuth2 / Service Account credentials.
   - Replace `REPLACE_WITH_GOOGLE_SHEET_ID` with your actual Spreadsheet ID.
   - Confirm the sheet tab name is `Leads`.
3. **(Optional) Email Notifications**:
   - The **Send Lead Email Notification (Optional)** node is **disabled by default**.
   - Configure SMTP credentials in n8n and set `SMTP_USER` / `LEAD_NOTIFICATION_EMAIL` in n8n environment variables, then enable the node and test it.
4. Activate the workflow in n8n and copy the **Production Webhook URL** from the **Website Lead Webhook** node.

---

## 4. Environment Variables (Vercel / Server)

Add the following environment variables in your Vercel project settings (or `.env` for local `vercel dev`):

- `N8N_WEBHOOK_URL`: Your n8n Production Webhook URL (never prefix with `VITE_`).
- `N8N_WEBHOOK_SECRET` *(optional)*: Shared secret sent in the `x-webhook-secret` header.

See `.env.example` for placeholder values.

---

## 5. Testing the Lead Flow

### Valid Submission
1. Open `/contact` and fill in valid Name, Business Name, Email, WhatsApp Number, Service Required, and Message.
2. Submit the form and confirm:
   - Loading state appears (`Sending...`).
   - Success banner appears only after `/api/leads` returns `200 OK`.
   - A new row appears in Google Sheets with `status = New` and `source = Website Contact Form`.

### Demo Booking Flow
1. Click any **Book a Free Demo** button (navigates to `/contact?intent=demo`).
2. Confirm **Service Required** is preselected to `Free AI Demo`.
3. Submit and verify Google Sheets records `enquiryType = Free AI Demo` and `source = Website Demo CTA`.

### Validation & Error Handling
- **Empty / invalid fields**: Blocked on both client and server (`400 Bad Request`).
- **Missing `N8N_WEBHOOK_URL`**: `/api/leads` returns `503 Service Unavailable` and the UI shows a clear configuration error instead of faking success.
- **Webhook failure / timeout**: `/api/leads` returns `502 Bad Gateway` and displays an error alert to the visitor.
- **Duplicate submit**: Submitting the exact same payload twice within 2 minutes is blocked on both client and server (`409 Conflict`).

