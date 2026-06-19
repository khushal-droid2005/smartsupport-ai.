# SmartSupport AI

SmartSupport AI is a modern SaaS platform for AI-driven customer support, lead capture, appointment booking, and analytics.

## Structure

- `frontend/` - Next.js 15 app router, Tailwind CSS, NextAuth authentication UI.
- `backend/` - Express.js REST API with JWT authentication, Prisma ORM, OpenAI integration, Stripe payments, and Twilio WhatsApp support.

## Local development

1. Copy `.env.example` to `.env` in both `frontend/` and `backend/`.
2. Install dependencies:
   - `cd frontend && npm install`
   - `cd backend && npm install`
3. Run database migrations in backend:
   - `cd backend && npx prisma migrate dev --name init`
4. Start development servers:
   - `cd backend && npm run dev`
   - `cd frontend && npm run dev`
5. Open the app in the browser:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

## API proxy and runtime wiring

- Frontend requests use `/api/backend` as a proxy path.
- `frontend/next.config.mjs` rewrites `/api/backend/:path*` to the backend URL.
- `frontend/lib/api.ts` uses `baseURL: '/api/backend'` so all API calls go through the Next.js proxy.

## Stripe & local simulation

- The backend payment flow supports Stripe checkout when valid Stripe keys are configured.
- When Stripe API keys are missing or placeholder values are used, the app returns a simulated checkout response instead of failing.
- This allows local development without Stripe configuration while preserving the same UI flow.

## Docker deployment

- Docker Compose runs the full stack with PostgreSQL, backend, and frontend.
- Default service ports:
  - backend: `5000`
  - frontend: `3000`
  - db: `5432`

To start the stack:

```bash
docker compose up --build
```

## Required environment variables

- Backend:
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `OPENAI_API_KEY`
  - `STRIPE_SECRET_KEY`
  - `STRIPE_WEBHOOK_SECRET`
  - `STRIPE_PRICE_PRO`
  - `STRIPE_PRICE_ENTERPRISE`
  - `TWILIO_ACCOUNT_SID`
  - `TWILIO_AUTH_TOKEN`
  - `TWILIO_WHATSAPP_FROM`
  - `FRONTEND_URL`
- Frontend:
  - `BACKEND_URL`
  - `NEXT_PUBLIC_API_URL`
  - `NEXTAUTH_URL`
  - `NEXTAUTH_SECRET`

## Quick validation

Once both servers are running, verify the app and API integration with these URLs:

- Frontend: `http://localhost:3000`
- Backend root: `http://localhost:5000/`
- Proxy API example: `http://localhost:3000/api/backend/profile`

This README reflects the current local dev and Docker deployment wiring, including Stripe fallback behavior for development.