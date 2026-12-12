# Admin & Super Admin authentication

This project ships with a complete staff authentication UI for two roles:

| Role | Login | Register | Console |
| --- | --- | --- | --- |
| Administrator | `/admin/login` | `/admin/register` | `/admin` |
| Super Admin | `/superadmin/login` | `/superadmin/register` | `/superadmin` |
| Password reset | `/admin/forgot-password` | `/superadmin/forgot-password` | — |

## Demo mode

When `NEXT_PUBLIC_API_BASE_URL` is not set, the app runs in **local demo mode**.
No network requests are made; accounts and sessions are stored in the browser.

| Role | Email | Password | Access code |
| --- | --- | --- | --- |
| Administrator | `admin@crestmont.edu` | `Admin@2026` | `CREST-ADMIN-2026` |
| Super Admin | `root@crestmont.edu` | `Root@2026` | `CREST-ROOT-2026` |

The sign-in page shows a one-click "Use demo account" card. Registrations
created in demo mode can sign in immediately and are stored under the
`crestmont.admin.accounts` localStorage key.

> Demo mode is for UI development only. Passwords are stored in plain text in
> localStorage, so never enable it in production.
>
> Setting `NEXT_PUBLIC_API_BASE_URL` automatically disables demo mode.

## Real API mode

Set `NEXT_PUBLIC_API_BASE_URL` (see `.env.example`) and implement these
endpoints. All requests use `credentials: "include"`, so the API can issue an
HttpOnly session cookie.

| Method | Default path | Body | Expected response |
| --- | --- | --- | --- |
| `POST` | `/auth/admin/login` | `{ email, password, portal: "admin" }` | `{ user }` or `{ data: { user } }` |
| `POST` | `/auth/admin/register` | `{ name, email, password, role, employeeId, department, accessCode }` | `{ user }` (optional) |
| `POST` | `/auth/admin/logout` | — | Any 2xx |
| `POST` | `/auth/admin/forgot-password` | `{ email, role }` | Any 2xx |

The `user` object should include at least `id`, `name`, `email`, and `role`.
Accepted role values are `admin`, `administrator`, `superadmin`, `super_admin`,
`root`, `owner`, and `superuser` (case-insensitive).

Endpoint paths can be overridden with:

- `NEXT_PUBLIC_ADMIN_LOGIN_PATH`
- `NEXT_PUBLIC_ADMIN_REGISTER_PATH`
- `NEXT_PUBLIC_ADMIN_LOGOUT_PATH`
- `NEXT_PUBLIC_ADMIN_FORGOT_PASSWORD_PATH`

## How the guard works

- `AdminAuthProvider` hydrates the session from `localStorage` (remember me) or
  `sessionStorage`, and syncs across tabs.
- `/admin` allows both roles, so a Super Admin can also use the staff console.
- `/superadmin` only allows the `superadmin` role; administrators are redirected
  to `/admin`.
- Unauthenticated visitors are redirected to the matching login page.
- For production, also enforce authorization on the API. The client guard is a
  UX layer, not a security boundary.

## Files

```
src/lib/auth/                 types, validation, session storage, API service
src/providers/                AdminAuthProvider
src/components/auth/          shell, forms, fields, guard
src/app/(admin-auth)/         login / register / forgot-password routes
src/app/admin/                staff console + guard
src/app/superadmin/           root console + guard
```
