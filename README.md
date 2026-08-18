# 💰 SpendSmart — Student Expense Tracker

A production-quality full-stack finance management app designed for college students.

## ⚡ Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- MongoDB (local) or MongoDB Atlas (cloud)

> **Install Node.js first**: https://nodejs.org/en/download/ — run the Windows installer

## 🚀 Quick Setup

### 1. Configure Backend Environment

```bash
cd server
copy .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/student_expense_tracker
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

### 2. Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 3. Run the App

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Runs at: http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# Opens at: http://localhost:5173
```

## 🗄️ MongoDB Setup

**Local:**
- Download from: https://www.mongodb.com/try/download/community
- Use: `mongodb://localhost:27017/student_expense_tracker`

**Atlas (Cloud, Free):**
- Sign up at: https://www.mongodb.com/atlas
- Create free cluster → get connection string
- Use: `mongodb+srv://user:pass@cluster.mongodb.net/student_expense_tracker`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |
| PUT | /api/auth/profile | Update profile |
| GET | /api/transactions | List transactions |
| POST | /api/transactions | Create transaction |
| PUT | /api/transactions/:id | Update |
| DELETE | /api/transactions/:id | Delete |
| GET | /api/budgets | Get budgets |
| POST | /api/budgets | Create budget |
| GET | /api/analytics/summary | Dashboard summary |
| GET | /api/analytics/categories | Category breakdown |
| GET | /api/analytics/monthly | Monthly trend |
| GET | /api/analytics/insights | Smart insights |

## ✅ Features

- JWT authentication with protected routes
- Add/edit/delete expenses (8 categories: Food, Transport, Education, Shopping, Entertainment, Bills, Health, Other)
- Add/edit/delete income (6 sources: Pocket Money, Scholarship, Part-time Job, Freelancing, Gift, Other)
- Monthly budget management with per-category limits
- Progress bars with 70%/90%/100% warnings
- Dashboard with summary cards, spending charts, category donut chart
- Recharts-powered area chart + bar chart (switchable)
- Smart insights engine (budget projections, spending trends)
- Transaction search, filter, sort, and pagination
- Export transactions as CSV
- Analytics page (3M/6M/12M trend, category breakdown table)
- Profile settings (name, email, college, currency, monthly budget, theme)
- Light mode / Dark mode toggle
- Desktop sidebar + Mobile bottom navigation
- Glass morphism UI with Framer Motion animations
- Toast notifications for all actions
- Skeleton loading states & empty states
- Confirm dialogs before deleting

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite 5 |
| Styling | Tailwind CSS v3 |
| Charts | Recharts 2 |
| Animations | Framer Motion 11 |
| Routing | React Router v6 |
| Backend | Node.js + Express 4 |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |

## 🚀 Deployment

**Frontend (Vercel/Netlify):**
```bash
cd client && npm run build
# Deploy the dist/ folder
```

**Backend (Railway/Render):**
- Deploy the `/server` folder
- Set environment variables: PORT, MONGO_URI, JWT_SECRET

## 🔮 Future Improvements

1. Recurring transaction support
2. Savings goals tracker
3. AI-powered insights (GPT-4 integration)
4. PWA/offline support
5. Monthly PDF report export
6. UPI transaction auto-import
7. Financial health score
8. Google OAuth authentication
