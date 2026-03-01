# LexAuto - Render Deployment Guide

## Prerequisites
- ✅ Render account (render.com)
- ✅ PostgreSQL database on Render (already created)
- ✅ Gemini API key
- ✅ Google OAuth credentials

## Step 1: Database Setup (Already Done)
- PostgreSQL URL: `postgresql://lexauto_user:e5CT12getf4GahblJhCsyfh8xrENpvdh@dpg-d6i57q14tr6s73c5tjj0-a/lexauto`
- Run schema.sql to create tables

## Step 2: Backend Deployment

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/lexauto-backend.git
git push -u origin main
```

2. **Create new Web Service on Render**
   - Go to https://dashboard.render.com/new/webservice
   - Connect GitHub repo
   - Name: `lexauto-backend`
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables:
     ```
     DATABASE_URL=postgresql://lexauto_user:e5CT12getf4GahblJhCsyfh8xrENpvdh@dpg-d6i57q14tr6s73c5tjj0-a/lexauto
     GEMINI_API_KEY=YOUR_KEY
     GOOGLE_CLIENT_ID=YOUR_ID
     GOOGLE_CLIENT_SECRET=YOUR_SECRET
     PORT=3001
     ```

## Step 3: Frontend Deployment

1. **Update frontend .env**
```
REACT_APP_BACKEND_URL=https://lexauto-backend.onrender.com
```

2. **Push frontend code to GitHub**

3. **Create Static Site on Render**
   - Go to https://dashboard.render.com/new/static
   - Connect frontend repo
   - Name: `lexauto-frontend`
   - Build Command: `npm run build`
   - Publish Directory: `build`

## Step 4: Connect Backend to n8n

1. **Get Webhook URL** from n8n workflow
2. **Update backend** to call n8n endpoints

## Environment Variables for Backend

```
DATABASE_URL=postgresql://...
GEMINI_API_KEY=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
N8N_WEBHOOK_URL=http://localhost:5679/webhook/upload
PORT=3001
NODE_ENV=production
```

## Monitoring

- Backend logs: https://dashboard.render.com -> Services -> lexauto-backend -> Logs
- Frontend status: https://dashboard.render.com -> Static Sites -> lexauto-frontend

## Database Maintenance

- Access DB: Use Render console or psql
- Backup: Render automatically creates backups
- Run migrations: SSH into backend and run seed scripts

## Troubleshooting

**502 Bad Gateway**
- Check backend logs
- Verify DATABASE_URL is correct
- Ensure n8n is accessible

**CORS Issues**
- Update CORS_ORIGIN in backend .env
- Restart backend service

**File Upload Fails**
- Check file size limit
- Verify permissions on upload directory
- Check n8n workflow status
