# Seoul Treats NG

Korean snacks & ramen delivery website for FUTA and environs — built with React + Vite, Firebase backend.

## What's included

- Home, full product menu, cart, checkout (WhatsApp or pay-by-transfer flows)
- Order tracking by tracking ID + email
- How-to-prepare cooking guides for ramen/noodle items
- Contact page with delivery points
- Password-protected admin dashboard to manage orders

## Before this runs for real

1. **Set up Firebase** (free tier):
   - Go to https://console.firebase.google.com → Create a project
   - Enable **Firestore Database** (start in test mode, then lock down rules later)
   - Enable **Authentication** → Email/Password provider
   - Create one admin user under Authentication (this is your friend's dashboard login)
   - Go to Project Settings → General → Your apps → add a Web app → copy the config object

2. **Paste your Firebase config** into `src/lib/firebase.js`, replacing the placeholder values.

3. **Add real bank details** in `src/data/business.js` under `BANK_DETAILS`.

4. **Set up the payment confirmation email** — this is the one piece not yet wired up.
   When the admin marks an order "Paid" on the dashboard (`AdminDashboard.jsx`,
   `handleMarkPaid` function), it currently only updates the database status.
   To actually send the email, add a Firebase Cloud Function (or a service like
   EmailJS/Resend on the frontend) that triggers on that status change. There's
   a `// NOTE:` comment marking exactly where in the code.

## Running it

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. If you're running this in StackBlitz, CodeSandbox,
or GitHub Codespaces instead of locally, the same two commands apply — they'll
give you a forwarded preview link instead of localhost.

## Folder structure

```
src/
├── main.jsx              # Entry point
├── App.jsx                # Routes
├── index.css              # Design tokens
├── styles/layout.css      # All component/page styles
├── context/                # Cart + Auth state
├── data/                    # Products, cooking guides, business info — edit these for content changes
├── lib/                      # Firebase, orders, PDF generator
├── components/                 # Header, Footer, ProductCard, SpiceMeter
└── pages/                       # One file per route, admin/ has the dashboard
```

## Admin dashboard

Visit `/admin/login` and sign in with the email/password you created in
Firebase Authentication. From `/admin/dashboard` you can see all orders and
mark them Paid or Delivered.
