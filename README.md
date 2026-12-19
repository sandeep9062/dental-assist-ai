# DentAssist-AI - Fixed Authentication Issue

## Issue: User logged in still showing "unauthorised"

### Root Cause
The JWT authentication cookie was set with `sameSite: "strict"`, which is overly restrictive and prevented the cookie from being sent on subsequent API requests. This caused the `/api/users/me` endpoint to not recognize the authenticated user, resulting in a 401 Unauthorized response even after login.

### Changes Made

1. **`app/api/auth/login/route.ts`** (line 62):
   - Changed `sameSite: "strict" as const` → `sameSite: "lax" as const`
   - This allows the JWT cookie to be sent with more request types

2. **`lib/auth.ts`** (line 20):
   - Added type casting: `const payload = jwt.verify(token, secret) as AuthUser;`

### How it fixes the issue
With `sameSite: "lax"`, the browser will send the JWT authentication cookie on API requests, allowing the `getAuthUser()` function to properly authenticate the user. The user's session is now maintained correctly after logging in.

A modern, responsive web dashboard that integrates an AI-powered medical assistant, enabling users to:
- Analyze symptoms using AI.
- Consult virtual AI doctors.
- View auto-generated medical reports.
- Track medications and vitals.

---

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev

