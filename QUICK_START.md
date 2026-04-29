# LTMS Quick Start Guide

## 🚀 Getting Started

### 1. Installation
```bash
cd frontend
npm install
```

### 2. Environment Setup
Create `frontend/.env` file:
```bash
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
REACT_APP_ENABLE_MOCK_DATA=true
```

### 3. Start Development Server
```bash
npm start
```
Opens: `http://localhost:3000`

### 4. Login with Demo Credentials
- **Email:** any@email.com
- **Password:** any (mock authentication enabled)

---

## 📁 Project Structure Overview

```
frontend/src/
├── components/          # Reusable UI components
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   ├── PageHeader.tsx
│   ├── ProgramList.tsx
│   ├── BatchList.tsx
│   ├── SessionList.tsx
│   ├── AssessmentList.tsx
│   └── UserList.tsx
│
├── pages/              # Page components
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── DashboardPage.tsx
│   ├── ProgramsPage.tsx
│   ├── BatchesPage.tsx
│   ├── SessionsPage.tsx
│   ├── AssessmentsPage.tsx
│   ├── UsersPage.tsx
│   ├── ReportsPage.tsx
│   ├── ProfilePage.tsx
│   ├── SettingsPage.tsx
│   ├── NotFound.tsx
│   └── Unauthorized.tsx
│
├── services/           # API Integration
│   ├── api.ts         # Axios configuration
│   └── index.ts       # All service methods
│
├── context/            # State Management
│   └── AuthContext.tsx
│
├── utils/              # Helper Functions
│   └── ProtectedRoute.tsx
│
├── App.tsx            # Main application component
├── config.ts          # Configuration
├── index.tsx          # Entry point
└── styles/            # Global styles
```

---

## 🔐 Authentication & Authorization

### Users Can:
1. **Login/Register** - Create account with role selection
2. **View Dashboard** - Statistics, recent sessions, welcome message
3. **Manage Profile** - Edit personal information
4. **Access Settings** - Notification and security preferences

### Admin Users Additionally Can:
- Manage Programs (create, edit, delete)
- Manage Batches
- Manage Users
- View Reports & Analytics

### Trainer Users Additionally Can:
- Schedule Sessions
- Mark Attendance
- Create Assessments
- Collect Feedback

### Trainee Users Can:
- View Dashboard
- Attend Sessions
- Take Assessments
- Provide Feedback

---

## 📱 Responsive Design

✅ Mobile optimized (< 480px)  
✅ Tablet optimized (480px - 1024px)  
✅ Desktop optimized (> 1024px)  
✅ Touch-friendly buttons
✅ Readable fonts

---

## 🎨 Design System

**Color Palette:**
- Primary Blue: #1890ff
- Dark Blue: #001529
- Light Gray: #f5f5f5
- Success Green: #52c41a
- Error Red: #f5222d

**Component Library:** Ant Design 5.x

---

## 🔄 API Integration Points

### When Backend is Ready:

1. **Update** `.env`:
```bash
REACT_APP_API_URL=http://your-backend-api.com/api
REACT_APP_ENABLE_MOCK_DATA=false
```

2. **Backend URLs Expected:**
   - Base: `http://localhost:5000/api` (development)
   - Auth: `/auth/*`
   - Programs: `/programs/*`
   - Batches: `/batches/*`
   - Sessions: `/sessions/*`
   - Assessments: `/assessments/*`
   - Feedbacks: `/feedbacks/*`
   - Certificates: `/certificates/*`
   - Reports: `/reports/*`

3. **No Code Changes Needed** - All services are ready to use real API

---

## 🧪 Testing

### Development Testing
```bash
# With mock data enabled
npm start
```

### Integration Testing
```bash
# When backend is running
REACT_APP_API_URL=http://localhost:5000/api npm start
```

### Production Build
```bash
npm run build
```

Output: `frontend/build/` directory

---

## 📚 Key Features

### ✅ Implemented
- User authentication and authorization
- Dashboard with statistics
- Program management (admin)
- Batch management (admin)
- Session scheduling and attendance
- Assessment creation and submission
- User feedback collection
- Reports and analytics
- Profile and settings management
- Mobile responsive design
- Role-based access control

### ⏳ Backend Integration Needed
- Persistent data storage (database)
- Real API endpoints
- Certificate generation with QR codes
- Email notifications
- File storage
- Analytics calculations

---

## 🐛 Common Issues & Solutions

### Issue: "Module not found" errors
**Solution:** Run `npm install` in frontend directory

### Issue: CORS errors when calling API
**Solution:** Ensure backend CORS is configured, or update API URL in `.env`

### Issue: Authentication not working
**Solution:** Check that `REACT_APP_ENABLE_MOCK_DATA=true` for development

### Issue: Styling looks off
**Solution:** Clear cache and rebuild:
```bash
npm cache clean --force
npm start
```

---

## 📖 Documentation

**Read These Files:**
1. `COMPLETION_REPORT.md` - Full project summary
2. `DESIGN_GUIDE.md` - Design principles
3. `SRS_IMPLEMENTATION_STATUS.md` - Requirements tracking
4. `frontend/.env.example` - Environment setup

---

## 💡 Best Practices

### When Adding Components:
1. Use TypeScript interfaces for props
2. Keep components focused and reusable
3. Use Ant Design for consistency
4. Add proper error handling
5. Include loading states

### When Adding Services:
1. Follow the existing pattern in `services/index.ts`
2. Add proper TypeScript types
3. Use the centralized `api` instance
4. Include error handling

### When Adding Pages:
1. Create component in `/pages` directory
2. Add route in `App.tsx`
3. Protect routes if needed with `ProtectedRoute`
4. Add to sidebar menu if applicable

---

## 🔗 External Links (Integrated)

- Main Website: https://asapkerala.gov.in/
- Career Portal: https://careerlink.asapkerala.gov.in/
- Skill Parks: https://csp.asapkerala.gov.in/

All configured in `config.ts` for easy management.

---

## 📞 Support

### For Configuration Questions:
Check `frontend/src/config.ts`

### For API Integration:
Review `frontend/src/services/index.ts`

### For Routing:
Check `App.tsx`

### For Authentication:
Check `context/AuthContext.tsx`

---

## ✨ Technology Stack

- **Frontend:** React 18.x
- **Language:** TypeScript
- **UI Library:** Ant Design 5.x
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **State Management:** React Context API
- **Styling:** CSS & Ant Design styles

---

## 🎯 Next Steps

1. ✅ Frontend complete and ready
2. ⏳ Start backend API development
3. ⏳ Connect frontend to backend APIs
4. ⏳ Set up database
5. ⏳ Implement email notifications
6. ⏳ Add file upload/storage
7. ⏳ Deploy to production

---

**Happy Coding! 🚀**
