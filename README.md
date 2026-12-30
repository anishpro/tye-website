# Tye — The Family OS (`gettye.com`)

Marketing website and early-access waitlist for **Tye — The Family OS** (*"Everything your family needs, all tied together"*), built with Next.js 16 (App Router + Turbopack), React 19, TypeScript, and Tailwind CSS v4.

---

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI & Icons:** React `19.3.1`, `lucide-react`
- **Styling & Fonts:** Tailwind CSS `4.3.3` + Tye Navy design tokens (`app/globals.css`), `Geist` & `Newsreader` via `next/font/google`
- **Language & Linting:** TypeScript `5`, ESLint `10` (`eslint-config-next`)
- **Package Manager:** Yarn `1.22` (`yarn.lock`)
- **Process Manager (Server):** PM2 (`ecosystem.config.cjs`)

---

## Project Structure

```text
tye-website/
├── app/
│   ├── api/waitlist/route.ts    # POST /api/waitlist early-access endpoint
│   ├── privacy-policy/page.tsx  # /privacy-policy
│   ├── terms-of-use/page.tsx    # /terms-of-use
│   ├── apple-icon.png           # 180×180 Apple Touch Icon
│   ├── favicon.ico              # Multi-size (16/32/48) browser favicon
│   ├── icon.png                 # 512×512 high-DPI app icon
│   ├── globals.css              # Design tokens (--tye-*) & scoped site styles
│   ├── layout.tsx               # Root layout, fonts, and Open Graph metadata
│   ├── not-found.tsx            # Custom 404 page
│   └── page.tsx                 # Homepage (/)
├── components/
│   └── marketing/
│       ├── hero-visual.tsx          # Hero phone frame, halo, connectors & floating chips
│       ├── home-interactive.tsx     # Interactive checklists, Tye Assist demo, app tabs & FAQ
│       ├── legal-page.tsx           # Shared layout for Privacy Policy & Terms of Use
│       ├── marketing-provider.tsx   # Waitlist modal & HTML5 video player modal context
│       ├── site-footer.tsx          # Shared 4-column site footer
│       ├── site-header.tsx          # Sticky navbar (auto-adapts over dark navy sections)
│       └── waitlist-form.tsx        # Reusable email waitlist form component
├── public/
│   ├── app-screenshots/         # Real mobile app WebP screens (dashboard, calendar, groceries, assist, nye, family)
│   ├── images/                  # Video posters & Open Graph preview (video-poster.webp, video-reveal.webp)
│   ├── logo/                    # Brand mark (tye-logo.png)
│   └── videos/                  # Launch explainer (1:40) & narrated workflow walkthrough (7:00) MP4s
├── ecosystem.config.cjs         # PM2 production process configuration (127.0.0.1:3000)
├── next.config.ts               # Next.js configuration
└── package.json
```

---

## Environment Variables

Create a `.env.local` file in the project root for local overrides (or configure these in your server environment):

```bash
# Canonical site URL used to resolve Open Graph / social preview images (defaults to https://gettye.com)
NEXT_PUBLIC_SITE_URL=https://gettye.com

# Optional webhook URL to persist waitlist signups from POST /api/waitlist
# Receives JSON: { "email": "...", "platform": "iOS" | "Android" | "Both", "source": "...", "createdAt": "ISO-8601" }
# Compatible with Loops, Zapier, Make, ConvertKit, Resend, or a custom backend/Firestore endpoint.
WAITLIST_WEBHOOK_URL=
```

> **Note:** If `WAITLIST_WEBHOOK_URL` is not set, `POST /api/waitlist` still validates submissions and logs signups to stdout (`[waitlist] New signup...`) so forms and modals can be tested locally out of the box.

---

## Local Development Setup

### Prerequisites

- **Node.js:** `>= 20.9` (LTS recommended)
- **Yarn:** `1.22.x` (`corepack enable` or `npm i -g yarn`)

### 1. Install dependencies

```bash
yarn install
```

### 2. Run the development server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Typecheck, lint, and test a production build locally

```bash
# TypeScript check
npx tsc --noEmit

# ESLint check
yarn lint

# Production build & local start
yarn build
yarn start
```

---

## Production Server Setup & Deployment

The repository includes [`ecosystem.config.cjs`](./ecosystem.config.cjs) configured to run Next.js under **PM2** bound to `127.0.0.1:3000` behind a reverse proxy (such as Nginx or Caddy).

### 1. Initial server provisioning

```bash
# Clone the repository on the server
git clone <your-repo-url> /var/www/tye-website
cd /var/www/tye-website

# Install dependencies (frozen lockfile for reproducible builds)
yarn install --frozen-lockfile

# Configure production environment variables
cat << 'EOF' > .env.production.local
NEXT_PUBLIC_SITE_URL=https://gettye.com
WAITLIST_WEBHOOK_URL=https://your-webhook-endpoint.example.com/waitlist
EOF

# Build the optimized Next.js production bundle
yarn build
```

### 2. Start with PM2

```bash
# Install PM2 globally if not already installed
npm install -g pm2

# Start the app in production mode (binds to 127.0.0.1:3000)
pm2 start ecosystem.config.cjs --env production

# Persist the process list across server reboots
pm2 save
pm2 startup
```

### 3. Deploying updates (Zero/Low-downtime release flow)

Whenever new commits are pushed:

```bash
cd /var/www/tye-website
git pull origin main
yarn install --frozen-lockfile
yarn build
pm2 reload tye-website --update-env
```

Useful PM2 operational commands:

```bash
pm2 status tye-website
pm2 logs tye-website
pm2 restart tye-website
```

### 4. Reverse Proxy (Nginx Example)

Because `ecosystem.config.cjs` binds Next.js to `127.0.0.1:3000`, point Nginx (or Caddy) at `http://127.0.0.1:3000` and terminate SSL with Let's Encrypt / Certbot. Ensure HTTP byte-range headers stay enabled so the MP4 videos in `/videos/` support instant seeking:

```nginx
server {
    listen 80;
    server_name gettye.com www.gettye.com;

    # Optional: serve large static MP4 videos directly from disk with range-request support
    location /videos/ {
        alias /var/www/tye-website/public/videos/;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
