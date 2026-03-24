# fashionreps browser

A clean, fast browser for r/fashionreps with automatic buy link detection.

## Features
- Live feed from r/fashionreps (Hot / New / Top / Rising)
- Auto-detects buy links: Pandabuy, Taobao, Weidian, DHgate, Superbuy, etc.
- Search and filter by flair
- Auto-refreshes every 5 minutes
- Load more / pagination
- Mobile-friendly

## Setup (local)

**Requirements:** Node.js 18+

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open your browser
open http://localhost:3000
```

For development with auto-reload:
```bash
npm run dev
```

## Deploy to Railway (free, easiest)

1. Push this folder to a GitHub repo
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Select your repo — Railway auto-detects Node.js
4. Done. You get a public URL.

## Deploy to Render (free tier)

1. Push to GitHub
2. Go to https://render.com → New Web Service
3. Connect your repo
4. Build command: `npm install`
5. Start command: `npm start`
6. Done.

## Deploy to a VPS (DigitalOcean, Linode, etc.)

```bash
# On your server
git clone <your-repo>
cd fashionreps-browser
npm install
npm install -g pm2
pm2 start server/index.js --name fashionreps
pm2 save
pm2 startup
```

Then point nginx to port 3000.

## Customization

**Change the subreddit:** Edit `server/index.js` line 13 — replace `fashionreps` with any subreddit.

**Add more buy domains:** Edit `public/index.html` — find the `BUYING_DOMAINS` array and add entries.

**Change refresh interval:** Find `5 * 60 * 1000` in `index.html` and change the 5 to however many minutes you want.
