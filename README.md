# ICDCS Official Website

**Industries and Construction Development Cooperative Society (ICDCS)**  
Sinhala: කර්මාන්ත සහ ඉදිකිරීම් සංවර්ධන සමුපකාර සමිතිය  
Tamil: தொழில்துறை மற்றும் கட்டுமான மேம்பாட்டு கூட்டுறவு சங்கம்

---

## Features

- **Multilingual (EN / සිං / தமிழ்)**: Full client-side dictionary switching with persistent language preference and Unicode support (`Inter`, `Noto Sans Sinhala`, `Noto Sans Tamil`).
- **Official Brand Identity**: Uses the official ICDCS logo (`/public/images/icdcs-logo.jpg`) and brand palette (Navy Blue, Burgundy, Green, Orange, Gold, White).
- **Complete Institutional Pages**: Home, About Us (with interactive Board of Directors & Governing Body profiles), Our Activities, Cooperative Banking (savings, deposits, construction/enterprise loans, revolving funds, interactive calculator & FAQ), Cooperative Network (interactive diagram), Projects & Initiatives, News & Updates, Media Gallery (with category filters & lightbox), Contact (with interactive 9-province Sri Lanka map finder), Privacy Policy, and Terms.
- **6-Step Online Membership Application**: Fully translated (EN / සිං / தமிழ்) with step-by-step validation, draft auto-save, Sri Lankan Provinces & Districts, file validation, and reference number generation.
- **Dedicated Admin & CMS Control Panel (`/admin`)**: Separate full-screen sidebar layout with dedicated routes (`/admin`, `/admin/applications`, `/admin/directors`, `/admin/banking`, `/admin/projects`, `/admin/news`, `/admin/gallery`, `/admin/messages`, `/admin/content`) supporting live CRUD editing including director photo uploads, safe RFC-4180 CSV export, and Supabase Auth protection in production.
- **Interactive UI/UX**: Global luminous mouse pointer trail, ambient spotlight, click ripple burst (respects reduced motion & disables on touch), custom animated vector illustrations, and `Noto Serif Sinhala` + `Noto Sans Tamil` typography.
- **Security**: Server-side validation, input sanitization, rate limiting, honeypot spam protection, and Row Level Security (RLS).

---

## 1. Installation

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local` with your Supabase project credentials and site URL.

## 2. Database Setup (Supabase)

1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** and run the contents of `supabase/schema.sql`.
3. Create a private Storage bucket named `membership-documents` for applicant uploads.

## 3. Administrator Setup

### Option A: Self-Hosted / Local Secure Username & Password Login

Generate a salted `scrypt` password hash and session secret:

```bash
node scripts/hash-admin-password.mjs "YourStrongPasswordHere"
```

Copy the printed `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, and `ADMIN_SESSION_SECRET` lines into `.env.local` (never commit `.env.local`), then restart the server and sign in at `/admin/login`.

### Option B: Supabase Auth (Recommended for Multi-Admin Production)

1. In Supabase **Authentication > Users**, create your first administrator user.
2. Insert a matching record into `admin_users`:

```sql
INSERT INTO admin_users (id, email, full_name, role)
VALUES ('<USER_UUID>', 'admin@icdcs.lk', 'ICDCS Super Admin', 'super_admin');
```

## 4. Development & Build

```bash
npm run dev
```

For production:

```bash
npm run build
npm start
```

## 5. Deployment

Deploy directly to **Vercel** or any Node.js hosting platform. Set all environment variables from `.env.example` in your hosting dashboard.
