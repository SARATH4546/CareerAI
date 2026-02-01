# 🎓 AI Career Guidance Platform

An intelligent career counseling platform for Indian students, powered by AI (Google Gemini) to provide personalized career recommendations, guidance, and roadmaps.

## ✨ Features

### 🤖 AI-Powered Recommendations
- **Smart Career Assessment**: Interactive questionnaire analyzing student's interests, strengths, and goals
- **Gemini AI Integration**: Personalized career path suggestions with match scores
- **PDF Roadmap Generation**: Download comprehensive career roadmaps with exams, colleges, and timelines

### 📚 Comprehensive Guidance Modules
- **10th Class**: Stream selection guidance (MPC, BiPC, MEC, CEC, Arts)
- **12th Class**: Career path exploration with entrance exam details
- **Degree/B.Tech**: Branch-wise career opportunities (Higher Studies, Private Jobs, Government Jobs)
- **UPSC/Government Jobs**: Detailed exam information, salary structures, and preparation guides

### 🎯 Core Features
- **User Authentication**: Secure JWT-based authentication with role-based access
- **User Profiles**: Comprehensive profile management with academic and career preferences
- **Entrance Exams Database**: 20+ major exams (JEE, NEET, UPSC, CLAT, CAT, etc.)
- **Colleges Database**: 30+ top institutions (IITs, NITs, AIIMS, NLUs, IIMs)
- **Internship Finder**: Curated internship opportunities across major companies
- **SEO Optimized**: Dynamic metadata, sitemap, and robots.txt for better discoverability

### 🎨 Premium UI/UX
- **Modern Design System**: Glassmorphism, gradients, and smooth animations
- **Fully Responsive**: Mobile-first design with tablet and desktop optimization
- **Dark Mode Ready**: Prepared for theme switching
- **Framer Motion**: Smooth page transitions and micro-interactions

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **HTTP Client**: Axios

### Backend
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + Passport
- **AI**: Google Gemini API (@google/generative-ai)
- **PDF Generation**: PDFKit
- **API Documentation**: Swagger

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm/yarn/pnpm

### Installation

1. **Clone the repository**
```bash
git clone <https://github.com/SARATH4546/CareerAI.git>
cd career-guidance-ai
```

2. **Install dependencies**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

3. **Database Setup**
```bash
# Create PostgreSQL database
createdb career_guidance

# Run Prisma migrations
cd backend
npx prisma migrate dev
npx prisma generate
```

4. **Environment Variables**

Create `backend/.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/career_guidance"
JWT_SECRET="your-super-secret-jwt-key"
GEMINI_API_KEY="your-gemini-api-key"
PORT=3001
```

Get your Gemini API key from: https://aistudio.google.com/apikey

5. **Run the application**

```bash
# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend
npm run dev
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Swagger Docs: http://localhost:3001/api

## 📁 Project Structure

```
career-guidance-ai/
├── src/                          # Frontend source
│   ├── app/                      # Next.js app directory
│   │   ├── (auth)/              # Auth pages (login, register)
│   │   ├── assessment/          # AI assessment flow
│   │   ├── guidance/            # Guidance modules (10th, 12th, degree, upsc)
│   │   └── profile/             # User profile management
│   ├── components/              # Reusable UI components
│   │   └── ui/                  # Design system components
│   ├── lib/                     # Utilities and API client
│   └── store/                   # Zustand state stores
├── backend/                      # Backend source
│   ├── src/
│   │   ├── ai/                  # Gemini AI integration
│   │   ├── auth/                # Authentication module
│   │   ├── assessment/          # Assessment module
│   │   ├── pdf/                 # PDF generation service
│   │   ├── profile/             # User profile management
│   │   ├── prisma/              # Database service
│   │   └── users/               # User management
│   └── prisma/                  # Database schema & migrations
└── public/                       # Static assets

```

## 🔑 Key API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/profile` - Get current user

### AI & Assessment
- `POST /ai/recommend` - Generate AI career recommendations
- `POST /pdf/generate` - Generate PDF roadmap

### User Profile
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile

## 🧪 Testing

```bash
# Frontend tests
npm test

# Backend tests
cd backend
npm test

# E2E tests
npm run test:e2e
```

## 🚢 Deployment

### Frontend (Vercel)
```bash
# Deploy to Vercel
vercel deploy --prod
```

### Backend (Railway/Render)
1. Create a new project
2. Connect your GitHub repository
3. Add environment variables
4. Deploy

### Database (Railway/Supabase)
- Use managed PostgreSQL service
- Update `DATABASE_URL` in production environment

## 📝 Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `GEMINI_API_KEY` | Google Gemini API key | Yes |
| `PORT` | Backend server port | No (default: 3001) |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Google Gemini AI** - For powering the career recommendations
- **Next.js Team** - For the amazing React framework
- **NestJS Team** - For the robust backend framework
- **Vercel** - For Next.js and deployment platform

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for Indian students seeking career guidance**
