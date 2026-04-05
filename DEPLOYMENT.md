# Deployment Guide

## Quick Deploy to Vercel

### Prerequisites
- GitHub account
- Vercel account (free)
- Supabase account (free)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Medical PWA"

# Create a new repository on GitHub and push
git remote add origin https://github.com/yourusername/medical-pwa.git
git push -u origin main
```

### Step 2: Setup Supabase

1. Go to [Supabase](https://supabase.com) and create a new project
2. Once created, go to Settings → API
3. Copy the `Project URL` and `anon public` key
4. Go to SQL Editor and create a new query
5. Copy and paste the contents of `supabase/schema.sql`
6. Click Run
7. Go to Storage → New Bucket
8. Create bucket named `medical-files`
9. Set bucket policy to allow public uploads

### Step 3: Deploy to Vercel

**Option A: Vercel Dashboard**
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Build Command: `next build`
   - Output Directory: `.next`
5. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
   ```
6. Click Deploy

**Option B: Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts and add environment variables when asked
```

### Step 4: Configure Custom Domain (Optional)

1. In Vercel Dashboard, go to your project
2. Click Settings → Domains
3. Add your custom domain
4. Follow DNS configuration instructions

### Step 5: Update WhatsApp Number

1. In Vercel Dashboard, go to your project
2. Click Settings → Environment Variables
3. Update `NEXT_PUBLIC_WHATSAPP_NUMBER` with your actual business number
4. Redeploy if needed

## Post-Deployment Checklist

- [ ] Test form submission on upload page
- [ ] Verify file uploads work
- [ ] Check WhatsApp integration
- [ ] Test cost estimator
- [ ] Verify PWA install on mobile
- [ ] Check all pages load correctly
- [ ] Verify responsive design on mobile
- [ ] Test offline functionality
- [ ] Verify SSL certificate (HTTPS)

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Your Supabase anon/public key |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes | WhatsApp Business number with country code |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics tracking ID |
| `NEXT_PUBLIC_SENTRY_DSN` | No | Sentry error tracking DSN |

## Troubleshooting

### Build Errors

**Error: Cannot find module**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Error: PWA build fails**
- Check that `next.config.js` is correctly configured
- Ensure `public/manifest.json` exists
- Verify icons are in `public/icons/`

### Supabase Connection Issues

**Error: Failed to fetch**
- Verify Supabase URL is correct
- Check that anon key is not the service_role key
- Ensure RLS policies are configured

**Error: Permission denied**
- Check RLS policies in Supabase dashboard
- Verify storage bucket policies

### WhatsApp Integration Issues

**Link not opening**
- Ensure number format includes country code (e.g., +1234567890)
- Test on actual mobile device
- Check if WhatsApp is installed on device

## Performance Optimization

### Before Deployment

1. Run Lighthouse audit:
   ```bash
   npm run build
   npm start
   # Open Chrome DevTools → Lighthouse
   ```

2. Optimize images:
   - Use WebP format where possible
   - Compress images before upload
   - Use appropriate sizes

3. Check bundle size:
   ```bash
   npm run build
   # Check .next/static/chunks for large files
   ```

### After Deployment

1. Enable Vercel Analytics:
   - Dashboard → Analytics → Enable

2. Configure Speed Insights:
   - Dashboard → Speed Insights → Enable

3. Monitor Core Web Vitals:
   - Use Vercel dashboard
   - Or Google Search Console

## Security Checklist

- [ ] Environment variables are set (not in code)
- [ ] Supabase RLS policies are enabled
- [ ] Rate limiting is active on API routes
- [ ] HTTPS is enforced
- [ ] File upload restrictions are working
- [ ] Input validation on both client and server
- [ ] Privacy policy page exists
- [ ] Terms of service page exists
- [ ] Disclaimer is visible

## Maintenance

### Regular Tasks

**Weekly:**
- Check Supabase storage usage
- Review error logs
- Monitor conversion rates

**Monthly:**
- Update dependencies
- Review and optimize performance
- Backup database

**Quarterly:**
- Security audit
- Performance audit
- Content review

### Updating the App

```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Build and test locally
npm run build
npm start

# Deploy to production
vercel --prod
```

## Support

For deployment issues:
1. Check [Vercel Documentation](https://vercel.com/docs)
2. Check [Supabase Documentation](https://supabase.com/docs)
3. Review [Next.js Documentation](https://nextjs.org/docs)

## Production Checklist

### Pre-launch
- [ ] All environment variables configured
- [ ] Supabase database and storage set up
- [ ] WhatsApp number tested
- [ ] SSL certificate active
- [ ] Custom domain configured (optional)
- [ ] Privacy policy added
- [ ] Terms of service added
- [ ] Disclaimer visible on all forms
- [ ] Mobile responsiveness tested
- [ ] PWA install tested
- [ ] Offline functionality tested

### Launch Day
- [ ] Deploy to production
- [ ] Test live form submission
- [ ] Verify email/WhatsApp notifications
- [ ] Check analytics tracking
- [ ] Monitor error rates
- [ ] Test on multiple devices

### Post-launch
- [ ] Monitor user feedback
- [ ] Track conversion metrics
- [ ] Optimize based on data
- [ ] Regular security updates
