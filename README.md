# Medighar

Medighar is a React-based healthcare web application built with Vite, Tailwind CSS, React Router, and Firebase Authentication.

## Technology Stack

- React 19
- Vite
- Tailwind CSS v4
- React Router
- Firebase Authentication and Firestore
- Lucide React
- Framer Motion
- React Hook Form and Zod
- Axios

## Prerequisites

- Node.js and npm
- A Firebase project with a registered Web App
- Firebase Authentication with the Email/Password provider enabled
- Firestore configured in the Firebase project

## Getting Started

### 1. Install dependencies

```bash
npm ci
```

### 2. Configure Firebase environment variables

Create a local environment file by copying the example:

```powershell
Copy-Item .env.example .env.local
```

Open `.env.local` and replace the placeholder values with the exact configuration values from your Firebase Console under Project settings > General > Your apps.

The project currently expects these variables:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

The configured Firebase project ID should match `medighar-next`, as expected by the current Firebase client configuration.

Never commit `.env.local` or put service-account credentials in frontend code. Variables prefixed with `VITE_` are exposed to the browser; they must not contain private secrets.

### 3. Start the development server

```bash
npm run dev
```

### 4. Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Firebase Security

Firebase client-side code does not replace server-side access controls. Configure and verify Firestore Security Rules in Firebase Console before using real user data.

Rules must enforce authentication, document ownership, and permitted role changes. Do not rely solely on frontend checks to protect patient, doctor, or pharmacy data. Do not deploy unreviewed rules to a live project.

## Project Structure

```text
src/
  app/        # App-level composition
  assets/     # Static assets
  config/     # Configuration and constants
  context/    # React context providers
  data/       # Static or seed data
  docs/       # Project documentation
  features/   # Feature modules and components
  hooks/      # Custom React hooks
  layouts/    # Page layouts
  pages/      # Page components
  routes/     # Route definitions
  services/   # Firebase and other service modules
  shared/     # Reusable components and utilities
  styles/     # Global styles
```

## Validation

Before committing changes, run:

```bash
npm run lint
npm run build
```
