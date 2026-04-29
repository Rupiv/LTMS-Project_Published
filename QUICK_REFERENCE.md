# LTMS - Quick Reference Guide

## 🚀 Getting Started in 5 Minutes

### Windows Users:
```bash
setup.bat
```

### macOS/Linux Users:
```bash
chmod +x setup.sh
./setup.sh
```

### Manual Setup:

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

## 📋 Project Overview

**Learning & Training Management System (LTMS)** is a complete web application for managing:
- Training programs
- Batches and sessions
- Trainer and trainee management
- Attendance tracking
- Assessments and evaluations
- Feedback collection
- Certificate generation

## 🏗️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT + bcryptjs
- **Validation:** Express Validator

### Frontend
- **Framework:** React.js
- **UI Library:** Ant Design
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **Form Management:** React Hook Form
- **State Management:** React Context

## 🔐 Authentication

### Login Flow:
1. User enters email and password
2. Backend validates credentials
3. JWT token issued
4. Token stored in browser cookie
5. Token sent with each API request
6. Token verified before processing requests

### User Roles:
- **Admin:** Full system access
- **Trainer:** Training delivery and evaluation
- **Trainee:** Learning and assessment participation

## 📊 Main Features

### For Admins:
```
Dashboard
├── Programs Management
│   ├── Create programs
│   ├── Edit programs
│   ├── View program details
│   └── Delete programs
├── Batch Management
│   ├── Create batches
│   ├── Assign trainers
│   ├── Manage trainees
│   └── Track progress
├── User Management
│   ├── View all users
│   ├── Edit user roles
│   ├── Manage access
│   └── Deactivate accounts
└── Reports & Analytics
    ├── Training metrics
    ├── Completion rates
    ├── Trainer performance
    └── Export reports
```

### For Trainers:
```
Dashboard
├── Session Management
│   ├── Schedule sessions
│   ├── Mark attendance
│   └── Complete sessions
├── Assessment
│   ├── Create assessments
│   ├── Evaluate trainees
│   └── Track scores
├── Feedback
│   ├── View feedback
│   └── Ratings
└── Reports
    ├── Batch progress
    └── Trainee performance
```

### For Trainees:
```
Dashboard
├── My Batches
│   ├── View enrolled batches
│   ├── Check schedule
│   └── Track progress
├── Sessions
│   ├── View schedule
│   ├── Check attendance
│   └── Join online sessions
├── Assessments
│   ├── View results
│   └── Review feedback
└── Certificates
    ├── View certificates
    ├── Download PDF
    └── Share certificates
```

## 🔌 API Endpoints Quick Reference

### Authentication
```
POST   /api/auth/register          # Register new user
POST   /api/auth/login              # Login user
GET    /api/auth/profile            # Get user profile
PUT    /api/auth/profile            # Update profile
PUT    /api/auth/password           # Change password
```

### Programs
```
POST   /api/programs                # Create program
GET    /api/programs                # List programs
GET    /api/programs/:id            # Get program
PUT    /api/programs/:id            # Update program
DELETE /api/programs/:id            # Delete program
```

### Batches
```
POST   /api/batches                 # Create batch
GET    /api/batches                 # List batches
GET    /api/batches/:id             # Get batch
PUT    /api/batches/:id             # Update batch
DELETE /api/batches/:id             # Delete batch
POST   /api/batches/:id/add-trainee # Add trainee
POST   /api/batches/:id/remove-trainee # Remove trainee
```

### Sessions
```
POST   /api/sessions                # Create session
GET    /api/sessions                # List sessions
GET    /api/sessions/:id            # Get session
PUT    /api/sessions/:id            # Update session
DELETE /api/sessions/:id            # Delete session
POST   /api/sessions/:sessionId/mark-attendance # Mark attendance
GET    /api/sessions/:id/attendance # Get attendance
```

### Assessments
```
POST   /api/assessments             # Create assessment
GET    /api/assessments             # List assessments
GET    /api/assessments/:id         # Get assessment
PUT    /api/assessments/:id         # Update assessment
DELETE /api/assessments/:id         # Delete assessment
GET    /api/assessments/trainee/:id # Get trainee assessments
```

### Feedback
```
POST   /api/feedback                # Submit feedback
GET    /api/feedback                # List feedback
GET    /api/feedback/:id            # Get feedback
GET    /api/feedback/batch/:batchId/summary # Batch summary
DELETE /api/feedback/:id            # Delete feedback
```

### Certificates
```
POST   /api/certificates/generate   # Generate certificate
GET    /api/certificates            # List certificates
GET    /api/certificates/:id        # Get certificate
GET    /api/certificates/verify/:certificateNumber # Verify
PUT    /api/certificates/:id/revoke # Revoke certificate
GET    /api/certificates/:id/download # Download certificate
```

## 📁 Project Structure

```
LTMS-Project/
├── backend/
│   ├── src/
│   │   ├── config/              # Database configuration
│   │   ├── controllers/         # Request handlers
│   │   ├── middleware/          # Auth, error handling
│   │   ├── models/              # MongoDB schemas
│   │   ├── routes/              # API routes
│   │   ├── utils/               # Helper functions
│   │   └── server.js            # App entry point
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/               # Page components
│   │   ├── services/            # API calls
│   │   ├── context/             # State management
│   │   ├── utils/               # Helper functions
│   │   ├── styles/              # CSS files
│   │   ├── App.js               # Main component
│   │   └── index.js             # Entry point
│   ├── public/
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── README.md                    # Main documentation
├── INSTALLATION.md              # Setup guide
├── FEATURES.md                  # Features checklist
├── setup.sh                     # Linux/Mac setup script
└── setup.bat                    # Windows setup script
```

## 🗄️ Database Collections

### Users
- firstName, lastName, email, phone
- password (hashed), role, isActive
- qualifications, certifications, experience
- kycData (Aadhar, PAN, Bank)

### TrainingPrograms
- title, description, type (Online/Offline/Blended)
- duration, level, skills, objectives
- startDate, endDate, schedule
- trainers[], courses[], batches[]
- status, sectorCode, jobRoleCode

### Batches
- batchName, batchCode, program, trainer
- startDate, endDate, venue, maxCapacity
- trainees[] (enrolled users)
- status, sessions[]

### Sessions
- topic, trainer, venue, batch
- sessionDate, startTime, endTime
- sessionType (Physical/Online), meetingLink
- attendanceRecords[], isCompleted

### Assessments
- batch, trainee, assessmentType
- totalScore, maxScore, percentage
- status (Pass/Fail), remarks
- skillGaps[], improvementAreas[]

### Feedback
- batch, trainer, trainee
- rating (1-5), comments, suggestions
- isAnonymous, categories
- feedbackType

### Certificates
- certificateNumber, trainee, batch, program
- issueDate, qrCode, certificatePath
- attendancePercentage, assessmentScore
- status, verificationStatus

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ltms_db
JWT_SECRET=your_secret_key_here
JWT_EXPIRY=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Ensure MongoDB is running: `mongod` |
| Port 5000 in use | Kill process or change port in .env |
| CORS errors | Check CORS_ORIGIN in .env |
| API not responding | Verify backend is running: `npm run dev` |
| Login fails | Check JWT_SECRET is consistent |
| Dependencies not installing | Clear npm cache: `npm cache clean --force` |

## 📈 Performance Tips

1. **Database:**
   - Enable MongoDB indexing
   - Use pagination for large datasets
   - Optimize query patterns

2. **Frontend:**
   - Implement code splitting
   - Use lazy loading for routes
   - Optimize images
   - Cache API responses

3. **Backend:**
   - Use caching middleware
   - Implement compression
   - Rate limiting
   - Connection pooling

## 🔒 Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS/TLS
- [ ] Enable MongoDB authentication
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Regular security updates
- [ ] Enable logging and monitoring

## 📞 Support Resources

- **Main Documentation:** See `README.md`
- **Installation Guide:** See `INSTALLATION.md`
- **Features Checklist:** See `FEATURES.md`
- **API Documentation:** Check endpoints in `README.md`

## 🚀 Deployment Checklist

- [ ] Set production environment variables
- [ ] Configure MongoDB URI (Atlas or self-hosted)
- [ ] Build frontend: `npm run build`
- [ ] Deploy backend to cloud (AWS/Azure/GCP)
- [ ] Deploy frontend to CDN/hosting
- [ ] Configure domain and SSL
- [ ] Enable monitoring and logging
- [ ] Set up backups and disaster recovery
- [ ] Test all features
- [ ] Monitor performance

## 📊 Training Program Workflow Example

```
1. Admin creates program
   ↓
2. Admin creates batch from program
   ↓
3. Admin assigns trainer to batch
   ↓
4. Admin adds trainees to batch
   ↓
5. Trainer schedules sessions
   ↓
6. Trainer marks attendance
   ↓
7. Trainer creates assessments
   ↓
8. Trainees take assessments
   ↓
9. Trainer evaluates performance
   ↓
10. Trainees provide feedback
    ↓
11. System auto-generates certificates (if eligible)
    ↓
12. Admin generates reports
```

## 💾 Data Backup

**MongoDB Backup:**
```bash
mongodump --uri="mongodb://localhost:27017/ltms_db" --out=./backup
```

**MongoDB Restore:**
```bash
mongorestore --uri="mongodb://localhost:27017/ltms_db" ./backup
```

## 📱 Responsive Design

The application is fully responsive:
- Desktop (1920px+): Full layout
- Tablet (768px-1919px): Optimized layout
- Mobile (< 768px): Stacked layout

## 🎯 Next Steps

1. ✅ Install and run the application
2. ✅ Create admin account
3. ✅ Create training programs
4. ✅ Create batches and assign trainers
5. ✅ Register trainees
6. ✅ Schedule sessions
7. ✅ Track attendance and assessments
8. ✅ Generate certificates and reports

---

**Version:** 1.0.0 | **Date:** November 2025 | **For:** Vocman India Pvt. Ltd.
