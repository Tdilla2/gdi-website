# GDI Website Deployment Guide

## Project Overview

- **Project**: GDI Digital Solutions Website
- **Frontend**: React + Vite
- **Backend**: AWS Lambda + API Gateway (via AWS SAM)
- **Live URL**: https://gdidigitalsolutions.com

---

## AWS Infrastructure

### Frontend Hosting

| Resource | Value |
|----------|-------|
| S3 Bucket | `gdiwebsite` |
| S3 Region | `us-east-1` |
| CloudFront Distribution ID | `E1P1AX7OC6I0ZO` |
| CloudFront Domain | `d1kp8sp5rh16z3.cloudfront.net` |
| Custom Domains | `gdidigitalsolutions.com`, `www.gdidigitalsolutions.com` |

### Backend (Contact Form API)

| Resource | Value |
|----------|-------|
| Stack Name | `gdi-website-contact` |
| Region | `us-west-2` |
| Lambda Function | `gdi-contact-form-dev` |
| API Endpoint | `https://jugqc4sbj8.execute-api.us-west-2.amazonaws.com/dev/contact` |
| Runtime | Node.js 18.x |

### Other S3 Buckets (NOT for production)

- `gdi-digital-solutions-website` - **Do not use for production deployments**

---

## Deployment Commands

### Prerequisites

1. AWS CLI installed and configured
2. AWS SAM CLI installed (located at `C:\Program Files\Amazon\AWSSAMCLI\bin\sam.cmd`)
3. Node.js 18.x or higher

### Deploy Frontend

```bash
# 1. Install dependencies
cd /c/Users/richa/source/repos/gdi-website
npm install

# 2. Build the frontend
npm run build

# 3. Sync to S3 (IMPORTANT: use gdiwebsite bucket in us-east-1)
aws s3 sync dist s3://gdiwebsite/ --region us-east-1 --delete

# 4. Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id E1P1AX7OC6I0ZO --paths "/*"
```

### Deploy Backend

```bash
# 1. Install dependencies
cd /c/Users/richa/source/repos/gdi-website/backend
npm install

# 2. Build SAM application
"C:\Program Files\Amazon\AWSSAMCLI\bin\sam.cmd" build

# 3. Deploy to AWS
"C:\Program Files\Amazon\AWSSAMCLI\bin\sam.cmd" deploy
```

Or using npm scripts:
```bash
cd backend
npm install
npm run build
npm run deploy
```

### Deploy Both (Full Deployment)

```bash
# Frontend
cd /c/Users/richa/source/repos/gdi-website
npm install
npm run build
aws s3 sync dist s3://gdiwebsite/ --region us-east-1 --delete
aws cloudfront create-invalidation --distribution-id E1P1AX7OC6I0ZO --paths "/*"

# Backend
cd backend
npm install
"C:\Program Files\Amazon\AWSSAMCLI\bin\sam.cmd" build
"C:\Program Files\Amazon\AWSSAMCLI\bin\sam.cmd" deploy
```

---

## Configuration Files

### Backend Configuration

- **SAM Template**: `backend/template.yaml`
- **SAM Config**: `backend/samconfig.toml`
- **Local Test Env**: `backend/env.json`

### Frontend Configuration

- **Vite Config**: `vite.config.ts`
- **Environment**: `.env.local` (contains `VITE_API_ENDPOINT`)

---

## Environment Variables

### Backend (Lambda)

| Variable | Description |
|----------|-------------|
| `RECAPTCHA_SECRET_KEY` | Google reCAPTCHA v3 secret key |
| `ALLOWED_ORIGINS` | CORS allowed origins (comma-separated) |
| `SES_EMAIL` | Sender/recipient email (`info@gdidigitalsolutions.com`) |

### Frontend

| Variable | Description |
|----------|-------------|
| `VITE_API_ENDPOINT` | Backend API URL for contact form |

---

## Important Notes

1. **Correct S3 Bucket**: Always deploy frontend to `gdiwebsite` bucket in `us-east-1`. The `gdi-digital-solutions-website` bucket is NOT connected to the production domain.

2. **CloudFront Cache**: After S3 upload, always invalidate CloudFront cache for changes to appear immediately. Otherwise, cached content may persist for up to 24 hours.

3. **SAM CLI Path**: On Windows, SAM CLI may not be in PATH. Use the full path: `"C:\Program Files\Amazon\AWSSAMCLI\bin\sam.cmd"`

4. **Production Deployment**: For production backend deployment, use `npm run deploy:prod` (requires prod config in `samconfig.toml`).

5. **Cache Invalidation Time**: CloudFront invalidation typically completes within 1-5 minutes.

---

## Troubleshooting

### SAM command not found
Use the full path to SAM CLI:
```bash
"C:\Program Files\Amazon\AWSSAMCLI\bin\sam.cmd" build
```

### Changes not appearing on site
Ensure CloudFront cache was invalidated:
```bash
aws cloudfront create-invalidation --distribution-id E1P1AX7OC6I0ZO --paths "/*"
```

### Wrong bucket deployed to
The correct bucket for gdidigitalsolutions.com is `gdiwebsite` (us-east-1), NOT `gdi-digital-solutions-website`.

---

*Last updated: February 2026*
