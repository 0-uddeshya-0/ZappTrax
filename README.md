# ZappTrax - Career & Education Roadmap Platform

**A comprehensive platform for personalized career guidance and educational roadmaps with AI-powered assistance.**

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Docker and Docker Compose
- PostgreSQL (handled by Docker)

### Installation

1. **Clone and Setup**
```bash
git clone <repository-url>
cd ZappTrax
cp .env.example .env
# Edit .env with your configuration
```

2. **Start with Docker Compose**
```bash
# Start all services (PostgreSQL, Redis, ChromaDB, Backend, Frontend, CMS)
docker-compose up -d

# Or build and start
docker-compose up --build
```

3. **Development Setup (Alternative)**
```bash
# Install dependencies for all modules
npm run install:all

# Setup database
npm run db:setup

# Start all services in development
npm run dev
```

## 📁 Project Structure

```
ZappTrax/
├── backend/                 # NestJS API Server
│   ├── src/                # Source code
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── careers/        # Career data management
│   │   ├── roadmaps/       # Roadmap generation & tracking
│   │   ├── ai/             # AI/LLM integration
│   │   ├── gamification/   # XP, levels, achievements
│   │   ├── compliance/     # COPPA/GDPR compliance
│   │   ├── mentors/        # Mentor matching system
│   │   └── institutions/   # Institution management
│   ├── prisma/             # Database schema & migrations
│   └── Dockerfile
├── frontend-web/           # Next.js Web Application
│   ├── app/                # App Router (Next.js 13+)
│   ├── components/         # Reusable UI components
│   ├── styles/             # Tailwind CSS styles
│   ├── public/             # Static assets
│   └── Dockerfile
├── mobile-app/             # React Native + Expo
│   ├── src/                # Mobile app source
│   │   ├── screens/        # Screen components
│   │   ├── components/     # Reusable components
│   │   ├── navigation/     # Navigation setup
│   │   └── services/       # API and data services
│   ├── app.json            # Expo configuration
│   └── App.tsx             # Root component
├── cms/                    # Strapi CMS
│   ├── config/             # Strapi configuration
│   ├── src/                # Custom Strapi code
│   └── Dockerfile
├── shared/                 # Shared code between apps
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Common utilities
├── database/               # Database related files
│   ├── migrations/         # Database migration files
│   ├── seeds/              # Sample data
│   └── init.sql            # Initial database setup
├── docker/                 # Docker configurations
│   └── postgres/           # PostgreSQL initialization
├── scripts/                # Build & deployment scripts
├── .env.example            # Environment variables template
├── docker-compose.yml      # Multi-service Docker setup
└── package.json            # Root package.json with workspace scripts
```

## 🏗️ Architecture Overview

### Backend (NestJS)
- **Authentication**: JWT-based auth with role-based access control
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis for session management and API caching
- **AI Integration**: OpenAI GPT for career guidance and Q&A
- **Vector Database**: ChromaDB for semantic search of resources
- **Real-time**: WebSocket support for live features

### Frontend Web (Next.js 13+)
- **Rendering**: App Router with Server Components
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand + React Query for server state
- **Forms**: React Hook Form with Zod validation
- **Authentication**: NextAuth.js integration

### Mobile App (React Native + Expo)
- **Cross-platform**: iOS and Android from single codebase
- **Navigation**: React Navigation v6
- **State Management**: Zustand + React Query
- **Offline Support**: AsyncStorage for local data
- **Push Notifications**: Expo push notifications

### CMS (Strapi)
- **Content Management**: Articles, resources, career data
- **API**: Auto-generated REST and GraphQL APIs
- **Admin Panel**: Web-based content editing
- **Media Management**: File upload and management

## 🌟 Key Features

### Core Platform
- **Multi-role System**: Students, Parents, Mentors, Institutions, Admins
- **Personalized Roadmaps**: AI-generated career paths based on interests, region, and goals
- **Gamification**: XP points, levels, achievements to maintain engagement
- **Progress Tracking**: Step-by-step roadmap completion with attachments
- **Regional Compliance**: COPPA (US), GDPR (EU), and India-specific data protection

### AI-Powered Features
- **Intelligent Q&A**: Context-aware career guidance using LangChain and OpenAI
- **Resource Discovery**: Semantic search through career resources using vector embeddings
- **Adaptive Roadmaps**: AI modifications to roadmaps based on user progress and preferences
- **Career Matching**: Smart career suggestions based on interests and aptitude

### Social & Mentorship
- **Mentor Matching**: Connect students with industry professionals
- **Institution Portal**: Schools can manage and track student progress
- **Parent Dashboard**: Monitor child's progress with privacy controls
- **Community Features**: Achievement sharing and peer interaction

## 🔧 Development

### Backend Development
```bash
cd backend
npm run start:dev          # Development server with hot reload
npm run test               # Run tests
npm run prisma:studio      # Database GUI
npm run prisma:migrate     # Run migrations
```

### Frontend Development
```bash
cd frontend-web
npm run dev               # Next.js development server
npm run build             # Production build
npm run type-check        # TypeScript checking
```

### Mobile Development
```bash
cd mobile-app
npm start                 # Start Expo development server
npm run android          # Run on Android emulator
npm run ios              # Run on iOS simulator (macOS only)
```

### CMS Development
```bash
cd cms
npm run develop          # Strapi development mode
npm run build            # Build admin panel
npm run start            # Production mode
```

## 🔒 Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Database
DATABASE_URL=postgresql://zapptrax:zapptrax123@localhost:5432/zapptrax_db
REDIS_URL=redis://localhost:6379

# AI Services
OPENAI_API_KEY=your-openai-api-key
CHROMADB_URL=http://localhost:8000

# Security
JWT_SECRET=your-super-secret-jwt-key

# External Services
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# App URLs
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## 📱 Service Ports

- **Frontend Web**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **API Documentation**: http://localhost:4000/api
- **CMS Admin**: http://localhost:1337
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379
- **ChromaDB**: localhost:8000

## 🚀 Deployment

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment
See individual service READMEs for specific deployment instructions.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For questions and support:
- 📧 Email: support@zapptrax.com
- 📖 Documentation: [Full Documentation](./docs/)
- 🐛 Issues: [GitHub Issues](https://github.com/zapptrax/issues)

---

**Built with ❤️ by the ZappTrax Team**