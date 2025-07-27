# 🚀 Deployment Guide

This document provides comprehensive instructions for deploying the Rudhviyom Portfolio application to various platforms.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Vercel Deployment](#vercel-deployment)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Netlify Deployment](#netlify-deployment)
- [Firebase Hosting](#firebase-hosting)
- [AWS S3 + CloudFront](#aws-s3--cloudfront)
- [Docker Deployment](#docker-deployment)
- [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

### Required Tools
- Node.js (v18 or higher)
- npm or yarn
- Git
- Angular CLI (`npm install -g @angular/cli`)

### Build Verification
Before deploying, ensure your application builds successfully:

```bash
# Development build
ng build

# Production build
ng build --configuration production

# Verify output
ls dist/portfolio-app/browser/
```

## 🌐 Vercel Deployment

### Method 1: GitHub Integration (Recommended)

1. **Push to GitHub** (if not already done):
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Connect to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New" → "Project"
   - Import your repository
   - Configure settings:
     - **Framework Preset**: Angular
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist/portfolio-app/browser`

3. **Deploy**: Click "Deploy" and wait for completion

### Method 2: Vercel CLI

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Login**:
```bash
vercel login
```

3. **Deploy**:
```bash
vercel --prod
```

### Vercel Configuration (`vercel.json`)
```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist/portfolio-app/browser",
  "framework": "angular",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## 📄 GitHub Pages Deployment

### Method 1: Angular GitHub Pages

1. **Install deployer**:
```bash
npm install --save-dev angular-cli-ghpages
```

2. **Build and deploy**:
```bash
ng build --base-href "https://prajapatmk01.github.io/rudhviyom-portfolio/"
npx angular-cli-ghpages --dir=dist/portfolio-app/browser
```

### Method 2: GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: ng build --base-href "https://prajapatmk01.github.io/rudhviyom-portfolio/"
    
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist/portfolio-app/browser
```

## 🎯 Netlify Deployment

### Method 1: Drag & Drop

1. **Build locally**:
```bash
ng build --configuration production
```

2. **Deploy**:
   - Visit [netlify.com](https://netlify.com)
   - Drag `dist/portfolio-app/browser` folder to deployment area

### Method 2: Git Integration

1. **Connect repository** on Netlify dashboard
2. **Configure build settings**:
   - **Build command**: `ng build`
   - **Publish directory**: `dist/portfolio-app/browser`
   - **Node version**: `18`

### Netlify Configuration (`netlify.toml`)
```toml
[build]
  command = "ng build"
  publish = "dist/portfolio-app/browser"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🔥 Firebase Hosting

1. **Install Firebase CLI**:
```bash
npm install -g firebase-tools
```

2. **Login and initialize**:
```bash
firebase login
firebase init hosting
```

3. **Configure** (`firebase.json`):
```json
{
  "hosting": {
    "public": "dist/portfolio-app/browser",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

4. **Build and deploy**:
```bash
ng build --configuration production
firebase deploy
```

## ☁️ AWS S3 + CloudFront

### 1. Create S3 Bucket

```bash
aws s3 mb s3://your-portfolio-bucket --region us-east-1
```

### 2. Configure S3 for Static Hosting

```bash
aws s3 website s3://your-portfolio-bucket \
  --index-document index.html \
  --error-document index.html
```

### 3. Upload Files

```bash
ng build --configuration production
aws s3 sync dist/portfolio-app/browser/ s3://your-portfolio-bucket
```

### 4. Create CloudFront Distribution

```json
{
  "Origins": [{
    "Id": "S3-portfolio",
    "DomainName": "your-portfolio-bucket.s3.amazonaws.com",
    "S3OriginConfig": {
      "OriginAccessIdentity": ""
    }
  }],
  "DefaultCacheBehavior": {
    "TargetOriginId": "S3-portfolio",
    "ViewerProtocolPolicy": "redirect-to-https"
  },
  "CustomErrorResponses": [{
    "ErrorCode": 404,
    "ResponseCode": 200,
    "ResponsePagePath": "/index.html"
  }]
}
```

## 🐳 Docker Deployment

### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist/portfolio-app/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }
    }
}
```

### Build and Run

```bash
# Build image
docker build -t portfolio-app .

# Run container
docker run -p 80:80 portfolio-app
```

## 🔧 Environment Configuration

### Development Environment
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  analytics: false
};
```

### Production Environment
```typescript
// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.yourportfolio.com',
  analytics: true
};
```

## 📊 Performance Optimization

### Build Optimization
```bash
# Analyze bundle size
ng build --configuration production --stats-json
npx webpack-bundle-analyzer dist/portfolio-app/browser/stats.json
```

### Angular.json Optimizations
```json
{
  "budgets": [
    {
      "type": "initial",
      "maximumWarning": "500kb",
      "maximumError": "1mb"
    },
    {
      "type": "anyComponentStyle",
      "maximumWarning": "4kb",
      "maximumError": "8kb"
    }
  ]
}
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Routing Issues (404 on refresh)
**Problem**: Direct URLs return 404
**Solution**: Configure server rewrites to serve index.html for all routes

#### 2. Build Errors
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
```

#### 3. Base Href Issues
```bash
# For subdirectory deployment
ng build --base-href "/subdirectory/"
```

#### 4. Environment Variables
```bash
# Check environment
ng build --configuration=production
```

### Debug Deployment

1. **Check build output**:
```bash
ls -la dist/portfolio-app/browser/
```

2. **Test locally**:
```bash
npx http-server dist/portfolio-app/browser -p 8080
```

3. **Verify files**:
   - index.html exists
   - Assets are accessible
   - Routing works

## 🔄 Continuous Deployment

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: ng build --configuration production
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist/portfolio-app/browser
```

## 📈 Monitoring

### Analytics Setup
```typescript
// Add to index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Performance Monitoring
- Google PageSpeed Insights
- Lighthouse CI
- Web Vitals

---

## 📚 Additional Resources

- [Angular Deployment Guide](https://angular.io/guide/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Pages Guide](https://docs.github.com/en/pages)
- [Netlify Documentation](https://docs.netlify.com/)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)
