# Setup Guide – AI-Solutions Web Application

Follow these steps to run the application on your local machine.

---

## Prerequisites

Make sure the following are installed:

- **Node.js** v18 or higher → https://nodejs.org
- **PostgreSQL** v14 or higher → https://www.postgresql.org/download
- **VS Code** (recommended) → https://code.visualstudio.com

---

## Step 1 — Extract the Project

Unzip the downloaded file and open the `ai-solutions` folder in VS Code:

```bash
cd ai-solutions
```

---

## Step 2 — Configure the `.env` File

Open the `.env` file (already included) and update the following values:

```env
# PostgreSQL — update with your local credentials
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ai_solutions
DB_USER=postgres
DB_PASSWORD=your_postgres_password   ← CHANGE THIS

# Admin login credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123              ← CHANGE IF DESIRED

# Gemini API key — get from https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

# Google reCAPTCHA v2 — get from https://www.google.com/recaptcha/admin/create
RECAPTCHA_SITE_KEY=your_site_key_here
RECAPTCHA_SECRET_KEY=your_secret_key_here
```

> **Note:** The app works without reCAPTCHA in development mode — you will see a warning badge instead of the CAPTCHA widget. The form and admin login will still function.

---

## Step 3 — Create the PostgreSQL Database

Open pgAdmin or your terminal and run:

```sql
CREATE DATABASE ai_solutions;
```

> The database schema (tables + seed data) is applied **automatically** when the server starts. You do not need to run any SQL manually.

---

## Step 4 — Install Dependencies

In the VS Code terminal:

```bash
npm install
```

---

## Step 5 — Start the Server

```bash
npm start
```

Or for auto-restart on file changes (development):

```bash
npm run dev
```

You should see:
```
✅ Connected to PostgreSQL database
✅ Database schema initialized
🚀 AI-Solutions running at http://localhost:3000
🔐 Admin panel: http://localhost:3000/admin/login
```

---

## Step 6 — Open in Browser

| URL | Purpose |
|---|---|
| `http://localhost:3000` | Public website |
| `http://localhost:3000/contact` | Contact form |
| `http://localhost:3000/admin/login` | Admin panel (open from VS Code only) |

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `DB connection error` | Check DB_USER, DB_PASSWORD, and that PostgreSQL is running |
| `Cannot find module` | Run `npm install` again |
| Chatbot returns no reply | Verify GEMINI_API_KEY is valid in `.env` |
| reCAPTCHA not showing | Add RECAPTCHA_SITE_KEY — form still works without it in dev |
| Port already in use | Change PORT in `.env` (e.g. `PORT=3001`) |

---

## Getting a Gemini API Key (Free)

1. Visit https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API key"**
4. Copy the key into your `.env` file

---

## Getting reCAPTCHA v2 Keys (Free)

1. Visit https://www.google.com/recaptcha/admin/create
2. Choose **reCAPTCHA v2 → "I'm not a robot" Checkbox**
3. Add `localhost` as an allowed domain
4. Copy both the **Site Key** and **Secret Key** into your `.env` file
