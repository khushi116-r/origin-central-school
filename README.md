# Origin Central School — Official Website, Parent Portal & Admin Dashboard

A complete, modular, responsive multi-page web platform built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** for **Origin Central School (CBSE Affiliated School)**, structured for seamless future integration with a **Python Flask + MySQL** backend.

---

## 1. Technology Stack

- **Frontend:** HTML5, CSS3 (Custom Design System), Vanilla JavaScript (ES6+)
- **Typography:** Google Fonts (`Poppins` for headings, `Inter` for body text, `JetBrains Mono` for tabular IDs/metrics)
- **Charts & Analytics:** Chart.js (`js/vendor/chart.umd.js` bundled locally)
- **Icons:** Inline crisp SVG icon library (`js/utils.js`)
- **Demo Persistence:** Browser `localStorage` (`js/storage.js`) paired with structured JSON datasets (`data/*.json`)

---

## 2. Project Folder Structure

```text
/
├── index.html                  # Homepage
├── pages/                      # Public website pages (About, Academics, Admissions, Careers, Notices, Gallery, Facilities, Contact, Legal)
├── parent/                     # Parent Portal / ERP (Login, Dashboard, Attendance, Fees, Payment History, Results, Assignments, Profile)
├── admin/                      # Admin Dashboard (Login, Analytics Dashboard, CRUD for Students, Admissions, Enquiries, Faculty, Notices, Results, Gallery, Events, Vacancies, Job Apps, Fees, Settings)
├── css/                        # Modular stylesheets (style.css, components.css, forms.css, responsive.css, parent.css, admin.css, print.css)
├── js/                         # Modular JS controllers (config.js, storage.js, components.js, navigation.js, validation.js, charts.js, forms.js, admission.js, notices.js, gallery.js, faculty.js, results.js, parent-portal.js, admin.js, main.js)
├── data/                       # Sample JSON datasets mirroring future MySQL entities
└── assets/images/logo.svg      # Replaceable school crest logo
```

---

## 3. Running Locally

1. Install dependencies (for Vite dev/build tooling):
   ```bash
   npm install
   ```
2. Start the development server on port 3000:
   ```bash
   npm run dev
   ```
3. Or serve the root directory with any static HTTP server (e.g., `python3 -m http.server 3000`). Do **not** open HTML files via `file://` if testing JSON fetch workflows.

---

## 4. Customizing School Information, Logo & Images

All editable branding, contact details, affiliation number, social media links, age criteria, and image paths are centralized in **`js/config.js`** (and editable live in **Admin Dashboard → Website Settings**):

- **School Info:** Update `schoolName`, `affiliationNumber`, `address`, `phone`, `email`, `timings`, and `whatsappNumber` in `js/config.js`.
- **Replace the Logo:** Replace `assets/images/logo.svg` with your official `logo.png` or `logo.svg` and update `logoPath` in `js/config.js`.
- **Replace Images:** Update the `images` map (`hero`, `campus`, `principal`, `smartClassroom`, `scienceLab`, `library`, `sports`) inside `js/config.js`.
- **Manage Demo Data:** Default sample records are seeded in `js/storage.js` (and mirrored in `data/*.json`). You can reset all demo data anytime from **Admin Topbar → Admin Profile → Reset All Demo Data**.

---

## 5. Demonstration Credentials

> **Security Notice:** Client-side authentication and `localStorage` persistence are provided strictly for frontend demonstration. Never use client-side password checks in production.

- **Parent Portal (`parent/parent-login.html`):**
  - **Student / Parent ID:** `OCS-STU-2026-001`
  - **Password:** `parent123`
- **Admin Dashboard (`admin/login.html`):**
  - **Username:** `admin`
  - **Password:** `admin123`

---

## 6. Future Flask & MySQL Backend Architecture

### Proposed MySQL Entities
1. `students` (`id`, `name`, `class_name`, `section`, `roll_no`, `dob`, `gender`, `parent_name`, `phone`, `email`, `address`, `status`, `admission_year`)
2. `parents` (`id`, `student_id`, `father_name`, `mother_name`, `phone`, `email`, `password_hash`)
3. `teachers` (`id`, `name`, `designation`, `department`, `subject`, `qualification`, `experience`, `email`, `photo_url`, `bio`)
4. `admissions` (`id`, `submitted_at`, `status`, `student_name`, `dob`, `gender`, `applying_class`, `nationality`, `father_name`, `mother_name`, `phone`, `email`, `address`, `city`, `state`, `pin_code`, `previous_school`, `previous_board`)
5. `admission_enquiries` (`id`, `created_at`, `student_name`, `parent_name`, `phone`, `email`, `applying_class`, `message`, `status`)
6. `notices` (`id`, `title`, `category`, `published_date`, `is_important`, `is_published`, `summary`, `content`, `attachment_url`)
7. `events` (`id`, `title`, `event_date`, `category`, `venue`, `image_url`, `description`)
8. `gallery` (`id`, `title`, `category`, `image_url`, `caption`, `is_published`)
9. `results` (`id`, `academic_year`, `class_name`, `exam_name`, `student_id`, `roll_no`, `percentage`, `grade`, `subjects_json`, `is_published`)
10. `vacancies` (`id`, `title`, `department`, `qualification`, `experience`, `employment_type`, `deadline`, `is_published`, `description`)
11. `job_applications` (`id`, `submitted_at`, `applicant_name`, `email`, `phone`, `position`, `qualification`, `experience`, `resume_url`, `cover_letter`, `status`)
12. `fee_records` (`id`, `student_id`, `term`, `total_amount`, `paid_amount`, `due_date`, `paid_date`, `receipt_no`, `payment_method`, `status`)
13. `attendance` (`id`, `student_id`, `attendance_date`, `status`)
14. `admin_users` (`id`, `username`, `password_hash`, `role`, `created_at`)

### Proposed REST API Endpoints
- **Admissions:** `GET/POST /api/admissions`, `GET/PUT/DELETE /api/admissions/<id>`
- **Enquiries:** `GET/POST /api/enquiries`, `PUT/DELETE /api/enquiries/<id>`
- **Notices:** `GET/POST /api/notices`, `PUT/DELETE /api/notices/<id>`
- **Students:** `GET/POST /api/students`, `PUT/DELETE /api/students/<id>`
- **Results / Attendance / Fees:** `GET /api/results`, `GET /api/attendance`, `GET /api/fees`
- **Payments:** Server-side Razorpay order creation (`POST /api/payments/create-order`) and HMAC signature verification (`POST /api/payments/verify`).

---

## 7. Production Security Checklist

Before deploying to production:
- Replace `localStorage` auth with Flask server-side sessions (`HttpOnly`, `Secure`, `SameSite=Lax` cookies) and `bcrypt`/`argon2` password hashing.
- Enforce role-based authorization decorators (`@admin_required`, `@parent_required`) on every protected API endpoint.
- Store uploaded documents (birth certificates, resumes) in private object storage with MIME-type and file-size validation on the server.
- Process fee payments strictly via a server-verified gateway (e.g., Razorpay) over HTTPS; never collect or store raw payment card data in frontend code.
