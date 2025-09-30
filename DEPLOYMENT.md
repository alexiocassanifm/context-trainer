# Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Option 1: One-Click Deploy

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   cd contextapp
   vercel
   ```

3. **Follow prompts**:
   - Set up and deploy: Yes
   - Which scope: Your account
   - Link to existing project: No
   - Project name: context-trainer (or your choice)
   - Directory: ./
   - Override settings: No

4. **Done!** You'll get a URL like: `https://context-trainer.vercel.app`

### Option 2: GitHub Integration

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/context-trainer.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Automatic Deployments**:
   - Every push to `main` triggers a new deployment
   - Pull requests get preview URLs

## Deploy to Other Platforms

### Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `.next`
3. **Environment variables**: None required

### Self-Hosted (VPS/Server)

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm start
   ```

3. **Use PM2 for process management**:
   ```bash
   npm install -g pm2
   pm2 start npm --name "context-trainer" -- start
   pm2 save
   pm2 startup
   ```

4. **Configure nginx reverse proxy**:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Docker Deployment

1. **Create Dockerfile**:
   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app

   COPY package*.json ./
   RUN npm ci --only=production

   COPY . .

   RUN npm run build

   EXPOSE 3000

   CMD ["npm", "start"]
   ```

2. **Create .dockerignore**:
   ```
   node_modules
   .next
   .git
   ```

3. **Build and run**:
   ```bash
   docker build -t context-trainer .
   docker run -p 3000:3000 context-trainer
   ```

## Environment Configuration

This application has no required environment variables. Optional configurations:

```env
# Optional: Custom port
PORT=3000

# Optional: Node environment
NODE_ENV=production
```

## Performance Optimization

### For Production

1. **Enable compression** (automatic in Vercel)
2. **Use CDN** for static assets (automatic in Vercel)
3. **Enable caching** (Next.js handles this)

### Build Optimization

Already configured:
- Static page generation
- Automatic code splitting
- Tree shaking
- Minification

## Post-Deployment Checklist

- [ ] Homepage loads correctly
- [ ] All 5 scenarios are accessible
- [ ] Simulator interface works
- [ ] Token counter updates in real-time
- [ ] Documents can be added
- [ ] Tools can be added
- [ ] Metrics calculate correctly
- [ ] Animations are smooth
- [ ] No console errors
- [ ] Mobile view is acceptable

## Troubleshooting

### Build fails on deployment

**Issue**: `Module not found` errors
```bash
# Solution: Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Issue**: TypeScript errors
```bash
# Solution: Check tsconfig.json is included
# Ensure all .tsx files are valid
npm run build
```

### Runtime errors in production

**Issue**: Hydration mismatch
- Check for client-only code wrapped in `'use client'`
- Ensure no SSR incompatible dependencies

**Issue**: 404 on routes
- Verify App Router structure
- Check file naming (page.tsx not Page.tsx)

## Monitoring

### Recommended Tools

**Vercel Analytics** (if using Vercel):
- Automatic real-time analytics
- Performance metrics
- Visitor tracking

**Sentry** (error tracking):
```bash
npm install @sentry/nextjs
```

**Google Analytics**:
Add to `app/layout.tsx`:
```typescript
import Script from 'next/script'

// In <head>
<Script
  strategy="afterInteractive"
  src={`https://www.googletagmanager.com/gtag/js?id=GA_ID`}
/>
```

## Scaling Considerations

This is a static application with no backend:
- **No database** needed
- **No API** calls (pure client-side)
- **No authentication** required
- **Scales horizontally** easily

Can handle thousands of concurrent users on basic hosting.

## Custom Domain

### Vercel
1. Go to project settings
2. Click "Domains"
3. Add your domain
4. Update DNS records as shown

### Other platforms
Follow platform-specific documentation for custom domains.

## SSL/HTTPS

- **Vercel**: Automatic (Let's Encrypt)
- **Netlify**: Automatic
- **Self-hosted**: Use Certbot + nginx

## Backup and Updates

### Backup
- Code is in Git (no data to backup)
- No database to backup
- Export scenarios from `/lib/scenario-data.ts` if customized

### Updates
1. Pull latest code
2. Run `npm install`
3. Run `npm run build`
4. Deploy

## Support

For deployment issues:
- Check Vercel docs: https://vercel.com/docs
- Next.js docs: https://nextjs.org/docs
- Open an issue on GitHub

---

**Ready to deploy!** Start with Vercel for the easiest experience.
