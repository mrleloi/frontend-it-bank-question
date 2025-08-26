
// README.md
# Learning Platform Frontend - Phase 2

A modern, scalable frontend for the adaptive learning platform built with Next.js 14, TypeScript, and Clean Architecture principles.

## 🏗️ Architecture Overview

This implementation follows the Phase 2 architecture plan with clear separation of concerns:

```
src/
├── app/                     # Next.js App Router pages
├── core/                    # Business Logic Layer
│   ├── domain/             # Domain models and interfaces
│   ├── use-cases/          # Business operations
│   └── services/           # Domain services
├── infrastructure/         # External services layer
│   ├── api/                # API client and repositories
│   ├── store/              # Redux store configuration
│   └── cache/              # Caching layer
├── presentation/           # UI Layer
│   ├── components/         # React components
│   ├── hooks/              # Custom hooks
│   └── providers/          # Context providers
├── shared/                 # Shared utilities
│   ├── constants/          # App configuration
│   ├── types/              # TypeScript definitions
│   └── utils/              # Utility functions
└── tests/                  # Test suites
```

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Generate API types:**
   ```bash
   npm run gen:types
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

## 📋 Features Implemented

### Phase 1 Compatibility
- ✅ OpenAPI integration with type generation
- ✅ Basic authentication flow
- ✅ Question display and answering
- ✅ Spaced repetition card reviews

### Phase 2 Enhancements
- ✅ Clean Architecture implementation
- ✅ Redux Toolkit for state management
- ✅ Comprehensive type safety
- ✅ Modern UI components with Tailwind CSS
- ✅ Custom hooks for business logic
- ✅ Error handling and validation
- ✅ Responsive design
- ✅ Progressive web app foundation

## 🛠️ Technology Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **State Management:** Redux Toolkit + Redux Persist
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Form Handling:** React Hook Form + Zod
- **Testing:** Vitest + Testing Library
- **Code Quality:** ESLint + TypeScript

## 📱 Core Components

### Domain Layer
- **Entities:** User, Question, Session, Progress models
- **Value Objects:** Enums and typed constants
- **Repositories:** Interfaces for data access
- **Use Cases:** Business operations

### Infrastructure Layer
- **API Client:** Axios with interceptors and error handling
- **Repositories:** Implementation of domain interfaces
- **Store:** Redux slices for different features
- **Cache:** Query client configuration

### Presentation Layer
- **Components:** Reusable UI components
- **Hooks:** Custom hooks for API and business logic
- **Pages:** Next.js App Router pages

## 🧪 Testing Strategy

- **Unit Tests:** Domain logic and utilities
- **Component Tests:** React component behavior
- **Integration Tests:** API interactions
- **E2E Tests:** Critical user flows (planned)

Run tests:
```bash
npm test              # Run all tests
npm run test:coverage # Run with coverage
```

## 🔧 Development Scripts

```bash
npm run dev           # Start development server
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run ESLint
npm run type-check    # Run TypeScript checks
npm run gen:types     # Generate API types from OpenAPI
```

## 📦 Project Structure Details

### Clean Architecture Principles
1. **Domain Layer:** Pure business logic, no external dependencies
2. **Use Cases:** Application-specific business rules
3. **Infrastructure:** External concerns (API, database, etc.)
4. **Presentation:** UI components and user interaction

### State Management
- **Auth State:** User authentication and profile
- **Session State:** Active learning session
- **Review State:** Spaced repetition cards
- **Content State:** Content tree cache
- **UI State:** Modals, toasts, loading states

### Type Safety
- Full TypeScript coverage
- Generated types from backend OpenAPI spec
- Zod schemas for runtime validation
- Strict TypeScript configuration

## 🚦 Next Steps (Phase 3)

- [ ] AI-powered hints and feedback
- [ ] Real-time collaboration features
- [ ] Advanced analytics dashboard
- [ ] Offline mode support
- [ ] Progressive Web App features
- [ ] Community features and social learning

## 📄 License

Private - Learning Platform Project