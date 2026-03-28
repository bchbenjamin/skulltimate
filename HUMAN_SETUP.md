# Memorize — Human Setup Guide

> ⚠️ This guide covers steps the AI agent cannot perform automatically.
> Follow every step in order. Do NOT skip steps.

## Section 1: Neon Database Setup (10 minutes)

### Step 1.1 — Create Neon Account
1. Go to: https://console.neon.tech/signup
2. Sign up with GitHub (recommended) or email
3. Complete verification

### Step 1.2 — Create a New Project
1. Click **"+ New Project"** in the top right
2. Fill in:
   - **Project name:** `memorize`
   - **Database name:** `memorizedb`
   - **Region:** Choose closest to you
3. Click **"Create Project"**
4. ⚠️ **COPY the connection string** from the modal — you won't see it again!
   It looks like: `postgresql://user:pass@ep-xxxx.region.aws.neon.tech/memorizedb?sslmode=require`

### Step 1.3 — Run the Schema
1. In Neon Console → **SQL Editor** → **New Query**
2. Open `db/schema.sql` from this project
3. Copy its entire contents → paste → click **Run**
4. Verify: click **Tables** — you should see: `users`, `topics`, `review_logs`, `calibrations`

### Step 1.4 — Set Environment Variables
Add to `.env` locally and to Vercel:
```
NEON_DATABASE_URL=postgresql://user:pass@host/dbname?sslmode=require
JWT_SECRET=<run: openssl rand -hex 32>
```

---

## Section 2: Vercel Deployment (5 minutes)

```bash
npm install -g vercel
cd /path/to/memorize
vercel login           # Log in via browser
vercel                 # Follow prompts → project name: memorize
```

After deploy, add environment variables in:
**Vercel Dashboard → memorize → Settings → Environment Variables**

Then re-deploy: `vercel --prod`

---

## Section 3: n8n on Oracle Cloud (30 minutes)

### Step 3.1 — Create Oracle Cloud Account
1. Go to: https://www.oracle.com/cloud/free/
2. Sign up (card required for verification only — NOT charged)
3. Wait for activation email (~30 min)

### Step 3.2 — Create VM
1. Oracle Console → Compute → Instances → **Create Instance**
2. Config: Ubuntu 22.04, `VM.Standard.A1.Flex`, 2 OCPUs, 12 GB RAM
3. Download SSH keys → Click **Create**
4. Copy the **Public IP**

### Step 3.3 — Install n8n
```bash
ssh -i ~/.ssh/key.key ubuntu@<YOUR_IP>
sudo apt update && sudo apt install -y docker.io docker-compose
sudo systemctl enable --now docker
```

Create `docker-compose.yml` (see `n8n/synapse-alerts.json` for workflow).

### Step 3.4 — Open Firewall
Oracle Console → Instance → Subnet → Security Lists → **Add Ingress Rule**:
Source `0.0.0.0/0`, Port `5678`

Access n8n at: `http://<IP>:5678`

---

## Section 4: Telegram Bot
1. Open Telegram → search `@BotFather` → send `/newbot`
2. Copy token → add to env vars as `TELEGRAM_BOT_TOKEN`

---

## Section 5: Running Tests
```bash
npm install
npm test              # All test suites
npm run test:coverage # Coverage report
```
