# AI-Solutions – Customer Inquiry Tracking System

A dynamic, full-stack web application for **AI-Solutions**, a company providing AI-driven software products across multiple industries.

---

## 🌐 Features

### Public Website
- **Responsive Landing Page** with hero section, stats, and animated feature cards
- **6 Navigable Function Sections** (Solutions, Case Studies, Testimonials, Blog, Gallery, Events) — content fully managed via the admin dashboard
- **Contact Us Form** with field validation, Google reCAPTCHA v2, and automatic AI-generated response via Gemini API
- **Gemini AI Chatbot** with full session history — the chatbot remembers the entire conversation and provides contextual, multi-sentence replies
- Testimonials, Footer, 404 page

### Admin Dashboard (local access only)
- Password-protected login with Google reCAPTCHA v2
- View all inquiries with filter, sort, and search
- View individual inquiry details and AI-generated draft response
- Regenerate AI responses on demand
- Update inquiry status (New → Reviewed → Resolved)
- Delete inquiries
- Manage 6 homepage section buttons (title, content, icon)
- Add and delete testimonials
- Export data as **CSV** or **Excel (.xlsx)**
- Analytics: total inquiries, today's count, by country, monthly trend

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3 (custom), Vanilla JS, EJS templating |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| AI Integration | Google Gemini API (gemini-2.0-flash) |
| Security | express-session, Google reCAPTCHA v2 |
| Exports | ExcelJS (xlsx), csv-stringify |

---

## 📁 Project Structure

```
ai-solutions/
├── server.js              # Entry point
├── .env                   # Environment variables (pre-configured)
├── package.json
├── config/
│   └── db.js              # PostgreSQL connection pool
├── db/
│   └── schema.sql         # Auto-run on startup
├── middleware/
│   └── auth.js            # Admin session guard
├── routes/
│   ├── main.js            # Public routes + chatbot API
│   └── admin.js           # All admin routes
├── views/
│   ├── partials/          # nav, head, footer
│   ├── index.ejs          # Homepage
│   ├── section.ejs        # Section detail pages
│   ├── contact.ejs        # Contact form
│   ├── 404.ejs
│   └── admin/             # Dashboard, inquiries, sections, testimonials
│       └── partials/      # Sidebar
├── public/
│   ├── css/
│   │   ├── style.css      # Main site styles
│   │   └── admin.css      # Admin panel styles
│   └── js/
│       └── main.js        # Chatbot + nav JS
└── README.md
```

---

## 🔐 Admin Access

> ⚠️ The admin panel is **not linked** from the public website. Access it directly:

```
http://localhost:3000/admin/login
```

Default credentials (change in `.env`):
- **Username:** `admin`
- **Password:** `admin123`

---

## 🤖 AI Features

- **Contact Form:** On submission, Gemini drafts a personalised response to the customer's inquiry
- **Admin Panel:** Admins can regenerate AI responses per inquiry
- **Chatbot:** Maintains full session history — every reply is contextual and conversational, never a one-liner

---

## 📦 API Keys Required

| Service | Where to Get |
|---|---|
| Gemini API Key | https://aistudio.google.com/app/apikey |
| reCAPTCHA v2 Site Key | https://www.google.com/recaptcha/admin/create |
| reCAPTCHA v2 Secret Key | Same as above |

---

## 👨‍💻 Developer

**Rupesh Sah** — BSc (Hons) Computer Systems Engineering  
University of Sunderland  
CET333 Product Development
