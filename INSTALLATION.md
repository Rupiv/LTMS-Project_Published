# LTMS - Installation & Setup Guide

This guide will help you set up and run the Learning & Training Management System (LTMS) both locally and in production.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** (optional) - [Download](https://git-scm.com/)

## Project Structure

```
LTMS-Project/
├── backend/          # Node.js/Express API server
├── frontend/         # React.js web application
└── README.md         # Project documentation
```

## Quick Start (Development)

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ltms_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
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

**Important MongoDB Setup:**

If MongoDB is not already running:
```bash
# On Windows
net start MongoDB

# On macOS (if installed via Homebrew)
brew services start mongodb-community

# On Linux
sudo service mongod start
```

Start the backend server:
```bash
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB Connected: localhost
```

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
cp .env.example .env
```

The `.env` should look like:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000` in your browser.

## Test Accounts

After successful setup, use these credentials to test:

### Admin Account
- **Email:** admin@ltms.com
- **Password:** admin123
- **Role:** Admin

### Trainer Account
- **Email:** trainer@ltms.com
- **Password:** trainer123
- **Role:** Trainer

### Trainee Account
- **Email:** trainee@ltms.com
- **Password:** trainee123
- **Role:** Trainee

**Note:** These are example accounts. You'll need to register them first or create them via the API.

## Features by Role

### Admin Capabilities
- ✅ Create and manage training programs
- ✅ Create and manage batches
- ✅ Manage all users (trainers, trainees)
- ✅ View comprehensive reports and analytics
- ✅ Monitor training effectiveness
- ✅ Access system settings

### Trainer Capabilities
- ✅ Schedule and manage training sessions
- ✅ Mark attendance
- ✅ Create assessments
- ✅ Evaluate trainee performance
- ✅ Collect and view feedback
- ✅ Track trainee progress

### Trainee Capabilities
- ✅ View assigned batches
- ✅ Check session schedules
- ✅ View attendance records
- ✅ Check assessment results
- ✅ Provide feedback
- ✅ Download certificates

## API Endpoints

Once the backend is running, you can access:

- **Health Check:** `GET http://localhost:5000/api/health`
- **API Documentation:** Check README.md for complete endpoint list

### Example API Call (using curl):

```bash
# Register new user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "trainee",
    "phone": "9876543210"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## MongoDB Setup for Production

### Using MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ltms_db?retryWrites=true&w=majority
```

### Using MongoDB Self-Hosted

1. Install MongoDB on your server
2. Configure replication (for production)
3. Update connection string in `.env`

## Production Deployment

### Backend Deployment (AWS/Azure/GCP)

1. **Set Environment Variables:**
```env
NODE_ENV=production
JWT_SECRET=production_secret_key
MONGODB_URI=production_mongodb_uri
CORS_ORIGIN=https://yourdomain.com
```

2. **Install Dependencies:**
```bash
npm install --production
```

3. **Start Server:**
```bash
npm start
```

4. **Use Process Manager (recommended):**
```bash
npm install -g pm2
pm2 start src/server.js --name "ltms-backend"
pm2 save
pm2 startup
```

### Frontend Deployment (Netlify/Vercel/AWS S3)

1. **Build the application:**
```bash
npm run build
```

2. **Deploy built files:**
   - Copy `build/` folder contents to your hosting service
   - Update API URL in environment variables
   - Configure CORS headers

### Docker Deployment

Create `Dockerfile` in backend:
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["node", "src/server.js"]
```

Build and run:
```bash
docker build -t ltms-backend .
docker run -p 5000:5000 --env-file .env ltms-backend
```

## Troubleshooting

### Issue: MongoDB Connection Error
**Solution:**
```bash
# Ensure MongoDB is running
mongod

# Check MongoDB version
mongod --version

# Reset MongoDB connection string in .env
MONGODB_URI=mongodb://localhost:27017/ltms_db
```

### Issue: Port Already in Use
**Solution:**
```bash
# Find process using port 5000 (Windows)
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: CORS Errors
**Solution:** Update `.env` with correct CORS_ORIGIN:
```env
CORS_ORIGIN=http://localhost:3000  # for development
CORS_ORIGIN=https://yourdomain.com # for production
```

### Issue: JWT Token Invalid
**Solution:**
```env
# Ensure JWT_SECRET is consistent
# Clear browser cookies and re-login
```

### Issue: Dependencies Not Installing
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules

# Reinstall
npm install
```

## Performance Optimization

### Backend
- Enable caching: Redis integration
- Database indexing on frequently queried fields
- Implement pagination for large datasets
- Use compression middleware

### Frontend
- Code splitting with React.lazy()
- Image optimization
- CSS minification
- Lazy loading of routes

## Security Checklist

- [ ] Change default JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Enable MongoDB authentication
- [ ] Implement rate limiting
- [ ] Validate all user inputs
- [ ] Use environment variables for sensitive data
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Database Backup

```bash
# MongoDB backup
mongodump --uri="mongodb://localhost:27017/ltms_db" --out=./backup

# MongoDB restore
mongorestore --uri="mongodb://localhost:27017/ltms_db" ./backup
```

## Monitoring & Logs

### Backend Logs
```bash
# View server logs
pm2 logs ltms-backend

# View logs with timestamps
pm2 logs ltms-backend --lines 1000
```

### Frontend Errors
- Check browser console (F12)
- Check network tab for API errors
- Review browser Application tab for storage/cookies

## Support

For issues, errors, or questions:

1. Check the main README.md for API documentation
2. Review error messages in browser console
3. Check server logs for backend errors
4. Verify all environment variables are set correctly
5. Ensure MongoDB is running and accessible

## Next Steps

After successful setup:

1. Create admin account
2. Create training programs
3. Assign trainers to programs
4. Create batches
5. Register trainees
6. Start sessions and track progress
7. Generate reports

---

**Version:** 1.0.0
**Last Updated:** November 2025
**For:** Vocman India Pvt. Ltd.
