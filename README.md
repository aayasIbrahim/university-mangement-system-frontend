# Crestmont University Management System

A role-based university portal for managing the academic and administrative work behind a campus. The frontend brings student services and staff workflows together in one Next.js application, backed by a separately deployed university API.

## Problems solved by role

The portal gives each university role a focused workspace, reducing the need to coordinate academic and administrative work across disconnected tools.

| Role | Problem addressed | Workflows available |
| --- | --- | --- |
| **Administrator** | Institution-wide data, user access, admissions, and activity are difficult to oversee in separate systems. | Manage users and roles, review applications, configure academic structures, monitor audit logs, and access reports, records, and invoices. |
| **Department administrator** | Department teams need to manage their own programs and student progress without relying on central staff for every update. | Manage department programs, courses, batches, semesters, and sections; review applications; track enrollments, attendance, exams, transcripts, and reports. |
| **Registrar** | Admissions and academic records can become fragmented across the student lifecycle. | Review applications, maintain academic setup, and manage attendance, exams and marks, transcripts, and academic reports. |
| **Finance staff** | Student billing and payment status need a dedicated place to be managed and reviewed. | Work with invoices and semester records from a finance-focused dashboard. |
| **Instructor** | Class rosters, attendance, and assessment records need to stay connected to assigned teaching sections. | View sections and enrollments, record attendance, manage exams and marks, and access transcripts. |
| **Student** | Students need one place to find study progress, academic records, and payment information. | View courses, semesters, sections, enrollments, attendance, exams and marks, transcripts, invoices, and profile information. |

### Shared capabilities

- **Account access:** email/password registration and sign-in, email verification, forgot-password and reset-password flows. Google sign-in is also available when configured.
- **Academic administration:** departments, programs, courses, semesters, sections, batches, enrollments, exams, attendance, and transcripts.
- **Admissions and oversight:** application review, academic reports, audit logs, and payment workflows.
- **First-party API requests:** a same-origin `/api/v1` proxy keeps authentication cookies on the frontend origin.

## Built with

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- TanStack Query for server-state management
- TanStack Form and Zod for forms and validation
- Biome for linting and formatting

## How it is structured

```text
src/
├── app/
│   ├── (public)/          # Marketing and authentication pages
│   └── (dashboard)/       # Role-based portal pages
├── api/                   # Typed API request modules
├── components/            # Shared UI, forms, and feature modules
├── hooks/                 # Reusable data and mutation hooks
├── providers/             # Query, OAuth, and UI providers
├── routes/                # Role-specific navigation and route maps
└── validations/           # Zod schemas
```

The browser sends API calls to this app's `/api/v1` route. Next.js rewrites those requests to the configured backend, rather than exposing the backend URL to browser code. This also allows the API to set first-party, `httpOnly` authentication cookies.

## Run locally

### Requirements

- Node.js 20.9 or newer
- npm
- Access to a compatible university API

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Configure the API target in `.env.local`:

   ```dotenv
   API_PROXY_TARGET=https://your-api.example.com/api/v1
   ```

   `API_PROXY_TARGET` is the preferred server-side setting. If it is not set, the app falls back to `NEXT_PUBLIC_API_BASE_URL`. Point it to the API's `/api/v1` base URL.

4. (Optional) Enable Google sign-in by setting the client ID:

   ```dotenv
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-oauth-client-id
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Demo access

Add sandbox-only demo credentials for each role below if recruiters need hands-on access. Replace the placeholders only with accounts that contain test data; never use production passwords or real user accounts.

| Role | Demo email | Demo password |
| --- | --- | --- |
| Administrator | `<superadmin@gmail.com>` | `<Super@admin12345>` |
| Department administrator | `<department.admin@university.local>` | `<Department@admin12345>` |
| Registrar | `<registrar@university.local>` | `<Registrar@12345>` |
| Finance staff | `<finance.admin@university.local>` | `<Finance@admin12345>` |
| Instructor | `<instructor@university.local>` | `<Instructor@12345>` |
| Student | `<student@university.local>` | `<Student@12345>` |

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the project with Biome |
| `npm run format` | Format project files with Biome |

## Backend contract

This repository contains the frontend; the university API is configured separately. The API should provide the `/api/v1` endpoints consumed by the modules in `src/api`, support the account and academic workflows above, and issue authentication cookies compatible with same-origin proxying.

### Stripe Checkout return URLs

Set these variables in the **backend API environment** used to create Stripe Checkout sessions. They must point to the deployed frontend's student return pages:

```dotenv
STRIPE_SUCCESS_URL=https://university-mangement-system-eight.vercel.app/student/payment-success
STRIPE_CANCEL_URL=https://university-mangement-system-eight.vercel.app/student/payment-failed
```

The success page does not mark an invoice as paid; the backend Stripe webhook remains the source of truth for payment status.

## Configuration and security notes

- Keep `.env.local` out of version control; do not commit API credentials or private keys.
- `API_PROXY_TARGET` is server-side configuration. The browser talks to the local `/api/v1` path.
- Google sign-in is optional. Its OAuth client ID is public configuration; validate authorized origins in the Google Cloud project.


URL state sync — সব searchable/filterable/paginated list-এ page, search ও filters URL query params-এ রাখা, যাতে refresh/bookmark করলেও state থাকে।

Public pages — অন্তত পাঁচটি public content page নিশ্চিত করা; বর্তমানে public content-এর মধ্যে মূলত landing page আছে।
Loading/error handling — loading.tsx, error.tsx, not-found.tsx এবং data-fetching page-গুলোর উপযুক্ত skeleton/error states যোগ করা।
সব list-এর empty states এবং mobile/tablet/desktop responsive behavior যাচাই করা।
Application/file upload ও multi-step workflow requirement অনুযায়ী আছে কি না পরীক্ষা করা; upload থাকলে preview ও progress যোগ করা।