# PestX India - Deployment Guide (GitHub Codespace + Vercel)

## Part 1: Setup in GitHub Codespace

### Step 1: Upload Files to Codespace
Upload these files/folders to your GitHub Codespace:
- `src/` (entire folder)
- `public/` (entire folder)
- `package.json`
- `package-lock.json`
- `vite.config.ts`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `tailwind.config.ts`
- `postcss.config.js`
- `components.json`
- `index.html`
- `.gitignore`
- `eslint.config.js`
- `vitest.config.ts`
- `README.md`

**DO NOT upload:** `node_modules/`, `dist/`, `.git/`

### Step 2: Update vite.config.ts for Vercel
In Codespace, open `vite.config.ts` and change:
```typescript
export default defineConfig({
  base: "/", // Change from "/pestXindia/" to "/"
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Test Build (Optional)
```bash
npm run build
```

### Step 5: Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit - PestX India website"
```

### Step 6: Connect to GitHub Repository
```bash
git remote add origin https://github.com/kauthaleravindra/pestXindia.git
git branch -M main
```

### Step 7: Push to GitHub
```bash
git push -u origin main
```

If you get authentication error, use GitHub Personal Access Token:
1. Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token with `repo` scope
3. Use token as password when prompted

---

## Part 2: Deploy on Vercel

### Step 1: Sign Up / Login to Vercel
1. Go to https://vercel.com
2. Click "Sign Up" or "Login"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub account

### Step 2: Import Project
1. Click "Add New..." → "Project"
2. Find `kauthaleravindra/pestXindia` repository
3. Click "Import"

### Step 3: Configure Project Settings
**Framework Preset:** Vite
**Root Directory:** ./
**Build Command:** `npm run build`
**Output Directory:** `dist`
**Install Command:** `npm install`

### Step 4: Environment Variables (if needed)
- Skip this step (no environment variables needed for this project)

### Step 5: Deploy
1. Click "Deploy"
2. Wait 2-3 minutes for build to complete
3. Your site will be live at: `https://pestxindia.vercel.app` (or similar)

### Step 6: Custom Domain Setup
1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Click "Add Domain"
4. Enter: `pestxindia.com`
5. Click "Add"
6. Also add: `www.pestxindia.com`

### Step 7: Configure DNS (at your domain registrar)
Go to where you bought `pestxindia.com` and add these DNS records:

**For pestxindia.com (root domain):**
- Type: `A`
- Name: `@`
- Value: `76.76.21.21`

**For www.pestxindia.com:**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com`

**Wait 24-48 hours for DNS propagation** (usually takes 1-2 hours)

Vercel will automatically provide free SSL certificate for HTTPS.

---

## Part 3: Future Updates

### To Update Your Website:

**In GitHub Codespace:**
1. Make your changes to files
2. Run:
```bash
git add .
git commit -m "Description of changes"
git push origin main
```

**Vercel will automatically:**
- Detect the push to GitHub
- Build your project
- Deploy the new version
- Your site updates in 2-3 minutes!

---

## Troubleshooting

### Build Fails on Vercel
- Check build logs in Vercel dashboard
- Ensure `vite.config.ts` has `base: "/"`
- Verify all dependencies are in `package.json`

### Images Not Loading
- Ensure all images are in `public/` folder
- Use paths like `/logo.png` not `./logo.png`

### 404 on Page Refresh
Add `vercel.json` file:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## Important Notes

1. **Base Path:** Vercel uses root path `/`, not `/pestXindia/`
2. **Automatic Deployments:** Every push to `main` branch auto-deploys
3. **Preview Deployments:** Pull requests get preview URLs
4. **Free Tier:** Vercel free tier is sufficient for this project
5. **HTTPS:** Vercel provides free SSL certificate

---

## Contact Information
- Email: services@pestxindia.com
- Phone: (+91) 7820821488
