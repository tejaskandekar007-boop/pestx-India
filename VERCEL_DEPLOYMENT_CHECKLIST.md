# PestX India - Vercel Deployment Checklist

## ✅ Pre-Deployment Checklist

### Files Ready for Upload to GitHub Codespace:
- [x] `src/` folder (all React components)
- [x] `public/` folder (logo, PDFs, favicon, sitemap.xml)
- [x] `package.json` & `package-lock.json`
- [x] `vite.config.ts` (configured for Vercel with base: "/")
- [x] `vercel.json` (routing configuration)
- [x] `index.html` (with pestxindia.com meta tags)
- [x] `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
- [x] `tailwind.config.ts`
- [x] `postcss.config.js`
- [x] `components.json`
- [x] `.gitignore`
- [x] `eslint.config.js`
- [x] `vitest.config.ts`
- [x] `README.md`
- [x] `DEPLOYMENT_GUIDE.md`

---

## 📋 Step-by-Step Deployment

### PART 1: GitHub Codespace (5 minutes)

1. **Open GitHub Codespace**
   - Go to: https://github.com/kauthaleravindra/pestXindia
   - Click "Code" → "Codespaces" → "Create codespace on main"

2. **Upload Files**
   - Drag and drop all files listed above into Codespace

3. **Run Commands:**
   ```bash
   npm install
   npm run build
   git init
   git add .
   git commit -m "Initial commit - PestX India website"
   git remote add origin https://github.com/kauthaleravindra/pestXindia.git
   git branch -M main
   git push -u origin main
   ```

### PART 2: Vercel Deployment (3 minutes)

4. **Login to Vercel**
   - Go to: https://vercel.com
   - Click "Continue with GitHub"

5. **Import Project**
   - Click "Add New..." → "Project"
   - Select: `kauthaleravindra/pestXindia`
   - Click "Import"

6. **Configure Settings:**
   - Framework Preset: **Vite**
   - Root Directory: **.**
   - Build Command: **npm run build**
   - Output Directory: **dist**
   - Install Command: **npm install**

7. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site is live at: `https://pestxindia.vercel.app`

### PART 3: Custom Domain Setup (10 minutes)

8. **Add Domain in Vercel**
   - Go to Project → Settings → Domains
   - Add: `pestxindia.com`
   - Add: `www.pestxindia.com`

9. **Configure DNS at Domain Registrar**
   
   Go to your domain registrar (GoDaddy, Namecheap, etc.) and add:

   **A Record (for pestxindia.com):**
   - Type: `A`
   - Name: `@` or leave blank
   - Value: `76.76.21.21`
   - TTL: `3600` (or automatic)

   **CNAME Record (for www.pestxindia.com):**
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`
   - TTL: `3600` (or automatic)

10. **Wait for DNS Propagation**
    - Usually takes 1-2 hours
    - Can take up to 24-48 hours
    - Check status: https://dnschecker.org

11. **Verify SSL Certificate**
    - Vercel automatically provides free SSL
    - Your site will be accessible at: https://pestxindia.com

---

## 🎉 Post-Deployment

### Your Website URLs:
- **Production:** https://pestxindia.com
- **With www:** https://www.pestxindia.com
- **Vercel URL:** https://pestxindia.vercel.app

### Automatic Deployments:
Every time you push to GitHub, Vercel will:
1. Detect the change
2. Build your project
3. Deploy automatically
4. Update your live site in 2-3 minutes

### To Update Your Site:
```bash
# Make changes to your files
git add .
git commit -m "Your update message"
git push origin main
# Vercel deploys automatically!
```

---

## 🔍 Testing Checklist

After deployment, test these:
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Services page displays all services
- [ ] Contact form works
- [ ] Phone number clickable: (+91) 7820821488
- [ ] Email link works: services@pestxindia.com
- [ ] All PDF certificates download
- [ ] Logo displays correctly
- [ ] Favicon shows in browser tab
- [ ] Mobile responsive design works
- [ ] All colors (Blue, Green, Yellow) visible
- [ ] HTTPS works (SSL certificate)

---

## 📞 Contact Information
- **Email:** services@pestxindia.com
- **Phone:** (+91) 7820821488
- **Domain:** https://pestxindia.com

---

## 🆘 Troubleshooting

**Build fails on Vercel:**
- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json

**Domain not working:**
- Wait 24-48 hours for DNS propagation
- Verify DNS records at domain registrar
- Check: https://dnschecker.org

**404 errors on page refresh:**
- Ensure `vercel.json` is uploaded
- Check routing configuration

**Images not loading:**
- Verify images are in `public/` folder
- Check image paths start with `/`

---

## ✨ Features Included

✅ Blue, Green, Yellow theme matching logo
✅ Contact details: (+91) 7820821488, services@pestxindia.com
✅ 6 PDF certifications downloadable
✅ Responsive design (mobile, tablet, desktop)
✅ SEO optimized with meta tags
✅ Sitemap for search engines
✅ Fast loading with Vite
✅ Automatic HTTPS with Vercel
✅ Custom domain ready: pestxindia.com

---

**Ready to deploy? Follow the steps above! 🚀**
