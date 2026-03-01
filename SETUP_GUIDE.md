# 🏛️ LexAuto - Complete Setup Guide

## What You're Getting

✅ **n8n Workflows**
- File Upload + Gemini AI Analysis
- Gmail Integration (incoming emails)
- PostgreSQL CRUD operations

✅ **React Frontend Components**
- Dashboard (statistics)
- Mandanten/CRM (client management)
- Akten (case management)
- Belgeler (document upload + AI analysis)
- Reports & Analytics

✅ **Express Backend API**
- REST endpoints for all operations
- File upload handling
- Gemini AI integration
- PostgreSQL database operations

✅ **Database Schema**
- Mandanten (clients)
- Akten (cases)
- Belgeler (documents)
- Emails (Gmail sync)
- AI Analysis results

---

## Quick Start (Local Testing)

### 1. Database Setup
```bash
# Connect to Render PostgreSQL
psql postgresql://lexauto_user:e5CT12getf4GahblJhCsyfh8xrENpvdh@dpg-d6i57q14tr6s73c5tjj0-a/lexauto

# Run schema
\i schema.sql
```

### 2. Backend Setup
```bash
# Install dependencies
npm install

# Create .env file (copy from .env.backend)
# Update with your credentials

# Start server
npm start
# Server runs on http://localhost:3001
```

### 3. Frontend Setup
```bash
# Install dependencies
npm install

# Create .env
REACT_APP_BACKEND_URL=http://localhost:3001

# Start React
npm start
# Frontend runs on http://localhost:3000
```

### 4. n8n Setup
```bash
# n8n is already running on localhost:5679

# Import workflows:
1. Go to http://localhost:5679
2. Create workflow
3. Paste workflow_file_upload.json
4. Configure credentials:
   - PostgreSQL (use Render connection string)
   - Gemini API key
   - Gmail OAuth
```

---

## File Structure

```
/app
├── backend/
│   ├── server.js (Express server)
│   ├── package.json (dependencies)
│   ├── .env (credentials)
│   └── schema.sql (database)
│
├── frontend/
│   ├── src/
│   │   ├── App.js (main router)
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Mandanten.jsx
│   │   │   ├── Akten.jsx
│   │   │   ├── Belgeler.jsx
│   │   │   └── Reports.jsx
│   │   └── components/ui/ (Radix UI components)
│   └── .env
│
└── n8n/
    └── workflows/
        ├── workflow_file_upload.json
        ├── workflow_gmail_sync.json
        └── workflow_crud.json
```

---

## Integration Points

### Frontend → Backend
- API calls to Express server
- File uploads to `/api/belgeler/upload`
- CRUD operations on mandanten/akten

### Backend → Database
- PostgreSQL on Render
- Connection: `DATABASE_URL` env variable

### Backend → n8n (Optional)
- Webhook calls for advanced workflows
- Gmail sync triggers
- Automated email responses

### Backend → Gemini API
- Document analysis
- Legal issue extraction
- Deadline detection

### Gmail Integration
- OAuth 2.0 credentials required
- Automatic email import
- Template-based replies

---

## Environment Variables Needed

**Backend (.env)**
```
DATABASE_URL=postgresql://lexauto_user:e5CT12getf4GahblJhCsyfh8xrENpvdh@dpg-d6i57q14tr6s73c5tjj0-a/lexauto
GEMINI_API_KEY=your_key_here
GOOGLE_CLIENT_ID=your_id_here
GOOGLE_CLIENT_SECRET=your_secret_here
```

**Frontend (.env)**
```
REACT_APP_BACKEND_URL=http://localhost:3001
```

**n8n Credentials**
- PostgreSQL: Use DATABASE_URL
- Gemini: Use GEMINI_API_KEY
- Gmail: Use Google OAuth credentials

---

## Features Included

### Dashboard
- Real-time statistics
- Mandanten count
- Active cases
- Pending documents
- Urgent items

### CRM (Mandanten)
- Add/edit/delete clients
- Contact management
- Email & phone storage

### Case Management (Akten)
- Create cases
- Track status
- Set urgency levels
- Link documents

### Document Management (Belgeler)
- Upload documents
- AI-powered analysis
- Automatic deadline extraction
- Legal issue identification

### Gmail Integration
- Sync incoming emails
- Auto-categorize by case
- Draft automatic responses
- Store in database

### Reports
- Visual analytics
- Case statistics
- Document metrics
- Performance tracking

---

## Deployment (Render)

See `RENDER_DEPLOYMENT.md` for complete instructions

**Summary:**
1. Push code to GitHub
2. Create Web Service (backend)
3. Create Static Site (frontend)
4. Configure environment variables
5. Deploy!

---

## Customization

### Add Languages
- Modify UI components for Turkish/German
- Update form labels
- Translate email templates

### Modify AI Analysis
- Edit Gemini prompt in `server.js`
- Add custom extraction rules
- Train custom models

### Email Templates
- Edit in database
- Use Gmail API for sending
- Add signature blocks

### Dashboard Widgets
- Add more charts
- Custom metrics
- Predictive analytics

---

## Support & Troubleshooting

**Database Connection Issues**
- Verify DATABASE_URL
- Check Render network access
- Test with psql command

**API Errors**
- Check backend logs
- Verify n8n credentials
- Test endpoints with curl

**Frontend Errors**
- Check browser console
- Verify REACT_APP_BACKEND_URL
- Test API connectivity

---

## Production Checklist

- [ ] All credentials in .env
- [ ] Database backups configured
- [ ] CORS properly configured
- [ ] SSL enabled
- [ ] Rate limiting added
- [ ] Logging configured
- [ ] Error monitoring (Sentry)
- [ ] Database indexed
- [ ] API documented

---

**Built with:** React, Express, PostgreSQL, n8n, Gemini AI, Gmail API

**Last Updated:** March 1, 2026

Good luck! 🚀
