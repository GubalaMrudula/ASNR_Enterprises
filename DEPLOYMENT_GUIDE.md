# Deployment Guide - ARSNR ENTERPRISES Website

## Quick Deploy to Vercel (Recommended - No GitHub Required)

### Option 1: Using Vercel CLI (Easiest)

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Deploy from project directory**:
```bash
cd /Users/vyshnavimrudula/asnr-enterprises
vercel
```

3. **Follow the prompts**:
   - Login to Vercel (will open browser)
   - Link to existing project or create new
   - Confirm settings (defaults are fine)
   - Deploy!

4. **Your website will be live at**: `https://asnr-enterprises.vercel.app` (or custom domain)

### Option 2: Using Vercel Web Interface

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login (free account)
3. Click "Add New Project"
4. Choose "Import Git Repository" OR "Deploy from CLI"
5. If using CLI, run `vercel` in your project directory
6. Your site will be live in minutes!

### Option 3: Alternative Hosting Platforms

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### Railway
1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub (or use Railway CLI)
3. Connect repository or upload project

#### Render
1. Go to [render.com](https://render.com)
2. New Web Service
3. Connect repository or use manual deploy

## Environment Variables

No environment variables needed for basic deployment.

## Custom Domain

After deployment:
1. Go to Vercel dashboard
2. Project Settings → Domains
3. Add your custom domain
4. Update DNS records as instructed

## Post-Deployment Checklist

- [ ] Test all pages
- [ ] Verify images load correctly
- [ ] Test contact form
- [ ] Check mobile responsiveness
- [ ] Verify all links work
- [ ] Test navigation

## Support

For deployment issues:
- Vercel Docs: https://vercel.com/docs
- Vercel Support: support@vercel.com

---

**Your website will be live and shareable!** 🚀
