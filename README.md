# Learning & Training Management System (LTMS)

A comprehensive web application for managing training programs, batches, sessions, assessments, and certifications.

## Project Structure

```
LTMS-Project/
├── backend/                 # Express.js & Node.js backend
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/      # Route controllers
│   │   ├── middleware/       # Auth and error handling
│   │   ├── models/           # MongoDB schemas
│   │   ├── routes/           # API routes
│   │   ├── utils/            # Helper functions
│   │   └── server.js         # Main server file
│   ├── package.json
│   └── .env.example
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API service calls
│   │   ├── context/          # React context (Auth)
│   │   ├── utils/            # Utility functions
│   │   ├── styles/           # CSS files
│   │   ├── App.js            # Main app component
│   │   └── index.js          # Entry point
│   ├── public/
│   ├── package.json
│   └── .env.example
└── README.md
```

## Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control (Admin, Trainer, Trainee)
- Password management

### Admin Features
- Create and manage training programs
- Create and manage batches
- Manage trainers and trainees
- View reports and analytics
- Monitor training effectiveness

### Trainer Features
- Schedule and manage training sessions
- Mark attendance
- Create and evaluate assessments
- Collect feedback
- View trainee progress

### Trainee Features
- View assigned batches and sessions
- Check attendance records
- View assessment results
- Provide feedback
- Download certificates

### Core Modules

1. **Training Program Management**
   - Create programs with detailed attributes
   - Define learning objectives and outcomes
   - Tag with sector/job role codes
   - Track program status

2. **Batch Management**
   - Create batches for programs
   - Assign trainers
   - Add/remove trainees
   - Monitor batch progress

3. **Session Management**
   - Schedule training sessions
   - Support online and physical sessions
   - Mark attendance
   - Auto-reminders

4. **Assessment & Evaluation**
   - Pre and post-assessments
   - Continuous evaluation
   - Performance scoring
   - Skill gap analysis

5. **Feedback Management**
   - Structured feedback collection
   - Anonymous feedback option
   - Rating dashboards
   - Quality reports

6. **Certification**
   - Auto-certificate generation
   - QR code verification
   - PDF export and email delivery
   - NSDC integration ready

## Installation

### Prerequisites
- Node.js v14 or higher
- MongoDB
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file from .env.example:
```bash
cp .env.example .env
```

4. Update .env with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ltms_db
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRY=7d
CORS_ORIGIN=http://localhost:3000
```

5. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file from .env.example:
```bash
cp .env.example .env
```

4. Update .env:
```
REACT_APP_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Update password

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET /api/users/trainers` - Get all trainers
- `PUT /api/users/kyc/update` - Update KYC data

### Programs
- `POST /api/programs` - Create program
- `GET /api/programs` - Get all programs
- `GET /api/programs/:id` - Get program details
- `PUT /api/programs/:id` - Update program
- `DELETE /api/programs/:id` - Delete program

### Batches
- `POST /api/batches` - Create batch
- `GET /api/batches` - Get all batches
- `GET /api/batches/:id` - Get batch details
- `PUT /api/batches/:id` - Update batch
- `DELETE /api/batches/:id` - Delete batch
- `POST /api/batches/:id/add-trainee` - Add trainee to batch
- `POST /api/batches/:id/remove-trainee` - Remove trainee from batch

### Sessions
- `POST /api/sessions` - Create session
- `GET /api/sessions` - Get all sessions
- `GET /api/sessions/:id` - Get session details
- `PUT /api/sessions/:id` - Update session
- `DELETE /api/sessions/:id` - Delete session
- `POST /api/sessions/:sessionId/mark-attendance` - Mark attendance
- `GET /api/sessions/:id/attendance` - Get attendance records

### Assessments
- `POST /api/assessments` - Create assessment
- `GET /api/assessments` - Get all assessments
- `GET /api/assessments/:id` - Get assessment details
- `PUT /api/assessments/:id` - Update assessment
- `DELETE /api/assessments/:id` - Delete assessment
- `GET /api/assessments/trainee/:traineeId` - Get trainee assessments

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all feedback
- `GET /api/feedback/:id` - Get feedback details
- `GET /api/feedback/batch/:batchId/summary` - Get batch feedback summary
- `DELETE /api/feedback/:id` - Delete feedback

### Certificates
- `POST /api/certificates/generate` - Generate certificate
- `GET /api/certificates` - Get all certificates
- `GET /api/certificates/:id` - Get certificate details
- `GET /api/certificates/verify/:certificateNumber` - Verify certificate
- `PUT /api/certificates/:id/revoke` - Revoke certificate
- `GET /api/certificates/:id/download` - Download certificate

## Database Models

### User
- firstName, lastName
- email, phone
- password (hashed)
- role (admin, trainer, trainee)
- profileImage
- address
- kycData (aadhar, pan, bank details)
- qualifications, certifications
- experience, specializations

### TrainingProgram
- title, description, type
- duration, level, skills
- objectives, expectedOutcomes
- startDate, endDate, schedule
- trainers, batches, courses
- sectorCode, jobRoleCode
- maxTrainees, status

### Batch
- batchName, batchCode
- program, startDate, endDate
- trainer, venue, maxCapacity
- trainees (array of user IDs)
- status, sessions

### Session
- batch, topic, trainer
- venue, sessionDate
- startTime, endTime
- sessionType (Physical/Online)
- meetingLink, description
- attendanceRecords, isCompleted
- remarks

### Assessment
- batch, trainee
- assessmentType (PreAssessment, PostAssessment, Continuous)
- totalScore, maxScore, percentage
- status (Pass/Fail)
- evaluationDate, evaluatedBy
- remarks, skillGaps, improvementAreas

### Feedback
- batch, trainer, trainee
- feedbackType
- rating (1-5)
- comments, suggestions
- isAnonymous
- categories (contentQuality, trainerKnowledge, engagement, materials, facilities)

### Certificate
- certificateNumber (unique)
- trainee, batch, program
- issueDate, qrCode
- attendancePercentage, assessmentScore
- status (Issued, Revoked, Pending)
- verificationStatus (Verified, NotVerified, Expired)
- linkedWithNSDC, nsdcVerificationId

## Security Features

1. **JWT Authentication** - Secure token-based authentication
2. **Password Hashing** - bcryptjs for secure password storage
3. **Role-Based Access Control** - Fine-grained permission management
4. **CORS** - Cross-origin resource sharing configuration
5. **HTTPS/TLS Ready** - Secure API endpoints
6. **Data Encryption** - KYC and sensitive data handling

## Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Deployment

### Backend (AWS/Azure/GCP)
1. Set environment variables
2. Deploy to cloud service
3. Configure MongoDB Atlas or managed database
4. Set up CI/CD pipeline

### Frontend
1. Build production bundle: `npm run build`
2. Deploy to cloud storage (S3, Azure Blob, etc.)
3. Configure CDN for optimal performance

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ltms_db
JWT_SECRET=your_secret_key
JWT_EXPIRY=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@ltms.com
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=pdf,jpg,jpeg,png,doc,docx
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## Performance Requirements

- **Concurrent Users**: Handles up to 2,000 concurrent users
- **Response Time**: API responses within 500ms
- **Uptime**: 99.5% availability
- **Database**: Optimized MongoDB queries with indexing
- **Caching**: Implemented for frequently accessed data

## Scalability

- Microservices ready architecture
- Stateless API design
- Horizontal scaling support
- Load balancer compatible
- Database sharding ready

## Code Standards

- ESLint configured
- Consistent naming conventions
- Component-based architecture
- Service-oriented API calls
- Error handling best practices

## Support & Troubleshooting

For issues or questions:
1. Check the logs in console
2. Verify environment variables
3. Ensure MongoDB is running
4. Check network connectivity

## License

Confidential Information of Vocman India Pvt. Ltd.

## Version

Version 1.0.0 - Released November 2025

---

**Developed for Vocman India Pvt. Ltd.**
Learning & Training Management System (LTMS)
