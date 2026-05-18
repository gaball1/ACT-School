# ACT School - Activity Management System

A full-stack web application for managing school activities, student attendance, and a simple points system.

## Features

###  Students
- Browse and join activities
- Track attendance and points
- View personal dashboard

###  Teachers
- Create and manage activities
- Record student attendance
- Award points to students

###  Admins
- Approve/reject activities
- Manage users (students, teachers)
- View system analytics

###  Bilingual Support (Arabic / English)
- Full RTL support for Arabic language
- Language toggle button in navbar
- Persistent language preference (saved in localStorage)
- All pages and components fully translated

###  AI Chatbot (Gemini)
Integrated Gemini AI assistant that helps users interact with the system naturally:

**For Students:**
- Recommends approved activities based on interests
- Allows joining activities directly from chat
- Answers questions about activities, points, and attendance

**For Teachers & Admins:**
- Suggests activity ideas based on current trends
- Creates activities directly from chat conversations
- Provides insights about student participation
## 📸 Screenshots

###  Landing & Authentication

| Screenshot | Preview |
|------------|---------|
| Landing Page 1 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/landing-page.jpg" width="800"> |
| Landing Page 2 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/landing-page2.jpg" width="800"> |
| Landing Page 3 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/landing-page3.jpg" width="800"> |
| Landing Page 4 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/landing-page4.jpg" width="800"> |
| Landing Page 5 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/laning-page1.jpg" width="800"> |
| Signup Page | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/signup.jpg" width="800"> |
| Login Page | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/login.jpg" width="800"> |

###  Admin Dashboard

| Screenshot | Preview |
|------------|---------|
| Admin Dashboard | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/Admin-Dashboard.jpg" width="800"> |
| Admin Dashboard Analysis | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/Admin-Dashboard-Analysis.jpg" width="800"> |
| Dashboard View 1 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/dashboard.jpg" width="800"> |
| Dashboard View 2 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/dashboard1.jpg" width="800"> |
| Dashboard View 3 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/dashboard2.jpg" width="800"> |
| Dashboard View 4 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/dashboard3.jpg" width="800"> |
| Dashboard Analysis | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/Dashboard-analysis.jpg" width="800"> |

###  Teacher Panel

| Screenshot | Preview |
|------------|---------|
| Teacher Dashboard | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/teacher%20dashboard.jpg" width="800"> |
| Teacher Profile | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/Teacher-profile.jpg" width="800"> |
| Teacher Attendance | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/teacher%20attendance.jpg" width="800"> |

###  Student Panel

| Screenshot | Preview |
|------------|---------|
| Student Profile | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/profile-student.jpg" width="800"> |
| Profile | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/profile.jpg" width="800"> |
| Requested Activity | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/Requested-activity.jpg" width="800"> |

###  Activities Management

| Screenshot | Preview |
|------------|---------|
| Activities 1 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/activites.jpg" width="800"> |
| Activities 2 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/activites2.jpg" width="800"> |
| Activities 3 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/Activites%203.jpg" width="800"> |

###  Notifications

| Screenshot | Preview |
|------------|---------|
| Notifications | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/notification.jpg" width="800"> |
| Teacher Notifications | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/notification-t.jpg" width="800"> |

###  AI Assistant

| Screenshot | Preview |
|------------|---------|
| AI Assistant | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/Ai%20assistant.jpg" width="800"> |
| Chatbot 1 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/chatbot.jpg" width="800"> |
| Chatbot 2 | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/chatbot%202.jpg" width="800"> |

###  Attendance

| Screenshot | Preview |
|------------|---------|
| Attendance | <img src="https://raw.githubusercontent.com/gaball1/ACT-School/main/screenshots/attendance.jpg" width="800"> |

---
## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- RESTful API
- Google Gemini AI API

### Frontend
- React 19
- Vite
- Tailwind CSS
- Framer Motion
- React Query (TanStack)
- React Router DOM
- Axios
- React Hot Toast
- i18next (Internationalization)

## Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn
- Google Gemini API key (for AI chatbot)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI, JWT secret, and Gemini API key
npm start
```
###  AUTH API
```
┌─────────────────────────────────────────────────────────────────┐
│                        AUTH ENDPOINTS                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   POST /api/auth/register          POST /api/auth/login        │
│   ┌──────────────────┐            ┌──────────────────┐         │
│   │ {                │            │ {                │         │
│   │   name: "John",  │            │   email: "...",  │         │
│   │   email: "...",  │   ────►    │   password: "..."│         │
│   │   password: "...",│           │ }                │         │
│   │   role: "student"│            └────────┬─────────┘         │
│   │ }                │                   │                     │
│   └────────┬─────────┘                   ▼                     │
│            │                     ┌──────────────────┐         │
│            ▼                     │ {                │         │
│   ┌──────────────────┐           │   token: "...",  │         │
│   │ {                │           │   user: {...}    │         │
│   │   token: "...",  │           │ }                │         │
│   │   user: {...}    │           └──────────────────┘         │
│   │ }                │                                        │
│   └──────────────────┘                                        │
│                                                                 │
│   GET /api/auth/profile                                         │
│   ┌──────────────────┐      ┌──────────────────┐              │
│   │ Headers:         │ ────►│ {                │              │
│   │ Authorization:   │      │   _id: "...",    │              │
│   │ Bearer {token}   │      │   name: "...",   │              │
│   └──────────────────┘      │   email: "...",  │              │
│                              │   role: "...",   │              │
│                              │   points: 0      │              │
│                              │ }                │              │
│                              └──────────────────┘              │
└─────────────────────────────────────────────────────────────────┘
```
###  USERS API (Admin Only)
```
┌─────────────────────────────────────────────────────────────────┐
│                        USERS ENDPOINTS                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   GET /api/users/all          ┌──────────────────┐              │
│   ┌──────────────────┐        │ [                │              │
│   │ Headers: Bearer  │ ────►  │   { id: "1",    │              │
│   │ Token (Admin)    │        │     name: "John",│              │
│   └──────────────────┘        │     role: "admin"│              │
│                               │   },             │              │
│   GET /api/users/role/:role   │   { id: "2",    │              │
│   ┌──────────────────┐        │     name: "Jane",│              │
│   │ /role/student    │ ────►  │     role: "teacher"│            │
│   └──────────────────┘        │   }              │              │
│                               │ ]                │              │
│   PUT /api/users/:id          └──────────────────┘              │
│   ┌──────────────────┐        ┌──────────────────┐              │
│   │ Body:            │ ────►  │ {                │              │
│   │ { name: "...",   │        │   message: "...",│              │
│   │   role: "...",   │        │   user: {...}    │              │
│   │   class: "..."   │        │ }                │              │
│   │ }                │        └──────────────────┘              │
│   └──────────────────┘                                         │
│                                                                 │
│   DELETE /api/users/:id         ┌──────────────────┐            │
│   ┌──────────────────┐          │ {                │            │
│   │ Headers: Bearer  │ ────────►│   message:       │            │
│   └──────────────────┘          │   "Deleted..."   │            │
│                                 │ }                │            │
│                                 └──────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
```

###  ACTIVITIES API
```
┌─────────────────────────────────────────────────────────────────┐
│                      ACTIVITIES ENDPOINTS                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   POST /api/activities          ┌──────────────────┐            │
│   ┌──────────────────┐          │ {                │            │
│   │ Body:            │ ────►    │   message: "...",│            │
│   │ {                │          │   activity: {...}│            │
│   │   title: "...",  │          │ }                │            │
│   │   description:   │          └──────────────────┘            │
│   │   date: "...",   │                                        │
│   │   location: "...",│                                       │
│   │   maxParticipants:20,│                                    │
│   │   points: 15     │                                        │
│   │ }                │                                        │
│   └──────────────────┘                                        │
│                                                                 │
│   GET /api/activities                                           │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ Admin    ────────┼───────►│ All activities   │             │
│   │ Teacher  ────────┼───────►│ Own activities   │             │
│   │ Student  ────────┼───────►│ Approved only    │             │
│   └──────────────────┘        └──────────────────┘             │
│                                                                 │
│   GET /api/activities/:id                                       │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ { activityId }   │ ────►  │ Activity details │             │
│   └──────────────────┘        │ + participants   │             │
│                               └──────────────────┘             │
│                                                                 │
│   PUT /api/activities/:id                                       │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ Body:            │ ────►  │ {                │             │
│   │ { title: "...",  │        │   message: "...",│             │
│   │   description:   │        │   activity: {...}│             │
│   │ }                │        │ }                │             │
│   └──────────────────┘        └──────────────────┘             │
│                                                                 │
│   PUT /api/activities/:id/approve                               │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ Body:            │ ────►  │ {                │             │
│   │ { status:        │        │   message:       │             │
│   │   "approved" }   │        │   "Approved"     │             │
│   └──────────────────┘        │ }                │             │
│                               └──────────────────┘             │
│                                                                 │
│   POST /api/activities/:id/join                                 │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ Student only     │ ────►  │ {                │             │
│   └──────────────────┘        │   message:       │             │
│                               │   "Joined..."    │             │
│                               │ }                │             │
│                               └──────────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

###  ATTENDANCE API

```
┌─────────────────────────────────────────────────────────────────┐
│                      ATTENDANCE ENDPOINTS                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   POST /api/attendance                                          │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ Body:            │ ────►  │ {                │             │
│   │ {                │        │   message:       │             │
│   │   activityId:    │        │   "Attendance    │             │
│   │   studentId:     │        │   recorded"      │             │
│   │   status: "present"│      │ }                │             │
│   │ }                │        └──────────────────┘             │
│   └──────────────────┘                                        │
│                                                                 │
│   GET /api/attendance/activity/:activityId                      │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ { activityId }   │ ────►  │ [                │             │
│   └──────────────────┘        │   { student: {}, │             │
│                               │     status: "..."│             │
│   GET /api/attendance/student/:studentId          │             │
│   ┌──────────────────┐        │     date: "..."  │             │
│   │ { studentId }    │ ────►  │   }, ...         │             │
│   └──────────────────┘        │ ]                │             │
│                               └──────────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

###  NOTIFICATIONS API

```
┌─────────────────────────────────────────────────────────────────┐
│                     NOTIFICATIONS ENDPOINTS                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   GET /api/notifications                                        │
│   ┌──────────────────┐        ┌──────────────────┐             │
│   │ Headers: Bearer  │ ────►  │ [                │             │
│   └──────────────────┘        │   {              │             │
│                               │     title: "...",│             │
│   PUT /api/notifications/:id/read                │             │
│   ┌──────────────────┐        │     message:     │             │
│   │ { notificationId }│ ────► │       "...",     │             │
│   └──────────────────┘        │     read: false, │             │
│                               │     createdAt:   │             │
│   DELETE /api/notifications/:id                 │             │
│   ┌──────────────────┐        │       "..."      │             │
│   │ { notificationId }│ ────► │   }, ...         │             │
│   └──────────────────┘        │ ]                │             │
│                               └──────────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

###  ROLE ACCESS MATRIX

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         ROLE-BASED ACCESS                                   │
├─────────────────────┬───────────────┬───────────────┬───────────────────────┤
│ ENDPOINT            │   STUDENT     │   TEACHER     │        ADMIN          │
├─────────────────────┼───────────────┼───────────────┼───────────────────────┤
│ GET /activities     │  ✅ Approved  │  ✅ Own only  │      ✅ All           │
├─────────────────────┼───────────────┼───────────────┼───────────────────────┤
│ POST /activities    │      ❌       │      ✅       │        ✅             │
├─────────────────────┼───────────────┼───────────────┼───────────────────────┤
│ PUT /activities/:id │      ❌       │  ✅ Own only  │        ✅             │
├─────────────────────┼───────────────┼───────────────┼───────────────────────┤
│ POST /attendance    │      ❌       │      ✅       │        ✅             │
├─────────────────────┼───────────────┼───────────────┼───────────────────────┤
│ GET /users/all      │      ❌       │      ❌       │        ✅             │
├─────────────────────┼───────────────┼───────────────┼───────────────────────┤
│ PUT /users/:id      │      ❌       │      ❌       │        ✅             │
├─────────────────────┼───────────────┼───────────────┼───────────────────────┤
│ DELETE /users/:id   │      ❌       │      ❌       │        ✅             │
└─────────────────────┴───────────────┴───────────────┴───────────────────────┘
```

###  REQUEST & RESPONSE FLOW

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         API FLOW DIAGRAM                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌──────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐ │
│   │  Client  │───►│   Request    │───►│  Middleware  │───►│ Controller   │ │
│   │  (React) │    │  (Axios)     │    │  (Auth/Check)│    │  (Logic)     │ │
│   └──────────┘    └──────────────┘    └──────────────┘    └──────┬───────┘ │
│         ▲                                                        │         │
│         │                                                        ▼         │
│         │                                               ┌──────────────┐   │
│         │                                               │   Database   │   │
│         │                                               │  (MongoDB)   │   │
│         │                                               └──────┬───────┘   │
│         │                                                      │           │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    │           │
│   │  Response    │◄───│   Response   │◄───│   Response   │◄───┘           │
│   │  (UI)        │    │  Interceptor │    │   (JSON)     │                 │
│   └──────────────┘    └──────────────┘    └──────────────┘                 │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

###  TESTING CREDENTIALS
```
┌─────────────────────────────────────────────────────────────────┐
│                      TEST ACCOUNTS                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌─────────────────┬──────────────────────────┬──────────────┐ │
│   │ ROLE            │ EMAIL                    │ PASSWORD     │ │
│   ├─────────────────┼──────────────────────────┼──────────────┤ │
│   │ Admin           │ admin@school.com         │ 123456       │ │
│   ├─────────────────┼──────────────────────────┼──────────────┤ │
│   │ Teacher         │ teacher@school.com       │ 123456       │ │
│   ├─────────────────┼──────────────────────────┼──────────────┤ │
│   │ Student         │ student@school.com       │ 123456       │ │
│   └─────────────────┴──────────────────────────┴──────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

###  STATUS CODES

```
┌─────────────────────────────────────────────────────────────────┐
│                      HTTP STATUS CODES                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   200  ────►  OK - Request successful                          │
│   201  ────►  Created - Resource created successfully          │
│   400  ────►  Bad Request - Invalid data                       │
│   401  ────►  Unauthorized - Login required                    │
│   403  ────►  Forbidden - Insufficient permissions             │
│   404  ────►  Not Found - Resource doesn't exist               │
│   500  ────►  Server Error - Something went wrong              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```
### Project Structure
 ```
ACT-School/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── activityController.js
│   │   ├── userController.js
│   │   ├── attendanceController.js
│   │   ├── notificationController.js
│   │   └── aiController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Activity.js
│   │   ├── Attendance.js
│   │   └── Notification.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── activities.js
│   │   ├── users.js
│   │   ├── attendance.js
│   │   ├── notifications.js
│   │   └── ai.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── UI/
│   │   │   │   ├── LoadingSpinner.jsx
│   │   │   │   ├── ErrorMessage.jsx
│   │   │   │   └── LanguageSwitcher.jsx
│   │   │   └── Chatbot/
│   │   │       └── ChatbotMessage.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ActivitiesPage.jsx
│   │   │   ├── UsersPage.jsx
│   │   │   ├── AttendancePage.jsx
│   │   │   └── ChatbotPage.jsx
│   │   ├── contexts/
│   │   │   ├── AuthContext.jsx
│   │   │   └── LanguageContext.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── auth.js
│   │   │   ├── activities.js
│   │   │   ├── users.js
│   │   │   ├── attendance.js
│   │   │   └── ai.js
│   │   ├── i18n/
│   │   │   ├── index.js
│   │   │   └── locales/
│   │   │       ├── ar.json
│   │   │       └── en.json
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```
### AI Chatbot (Gemini)

This project includes an **AI Assistant** at route **`/chatbot`**:

- **Student**: recommends suitable **approved** activities and allows **Join** from the chat.
- **Teacher/Admin**: suggests new activity ideas and allows **Create activity** from the chat.

### Setup

Create backend env file:

- Copy `backend/.env.example` to `backend/.env`
- Fill:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `GEMINI_API_KEY`

Install dependencies:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Run:

```bash
# terminal 1
cd backend
npm run dev

# terminal 2
cd frontend
npm run dev
```

