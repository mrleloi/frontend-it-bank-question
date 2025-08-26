### Tổng quan Business Domain

Từ backend analysis:

*   **Learning Flow**: Start session → Get questions → Submit answers → Calculate spaced repetition → Update progress
*   **Content Hierarchy**: Topic (môn học) → Subtopic (chương) → Leaf (bài) → Facet (khía cạnh) → Questions
*   **Spaced Repetition Core**: Based on SM-2 algorithm với 4 difficulty ratings
*   **User Journey**: Anonymous browse → Register → Learn → Review → Track progress → Achievements

### Frontend Implementation Structure

    src/
    ├── app/                                    
    │   ├── (public)/                         # Public routes (no auth required)
    │   │   ├── layout.tsx                    # Public layout with marketing header
    │   │   ├── page.tsx                      # Landing page with hero, features
    │   │   ├── explore/                      
    │   │   │   ├── page.tsx                  # Browse content tree without login
    │   │   │   └── [topicId]/                
    │   │   │       └── page.tsx              # Topic detail page
    │   │   └── about/                        
    │   │       └── page.tsx                  # About the platform
    │   │
    │   ├── (auth)/                          # Auth routes (redirect if logged in)
    │   │   ├── layout.tsx                    # Minimal layout for auth pages
    │   │   ├── login/                        
    │   │   │   └── page.tsx                  # Login with email/password
    │   │   ├── register/                     
    │   │   │   └── page.tsx                  # Registration form
    │   │   ├── forgot-password/              
    │   │   │   └── page.tsx                  # Password reset request
    │   │   └── reset-password/               
    │   │       └── [token]/                  
    │   │           └── page.tsx              # Password reset with token
    │   │
    │   ├── (dashboard)/                      # Protected routes (auth required)
    │   │   ├── layout.tsx                    # Dashboard layout with sidebar
    │   │   ├── page.tsx                      # Dashboard home/overview
    │   │   │
    │   │   ├── learn/                        # Learning module
    │   │   │   ├── page.tsx                  # Learning hub - select what to learn
    │   │   │   ├── session/                  
    │   │   │   │   ├── page.tsx              # Active session view
    │   │   │   │   └── [sessionId]/          
    │   │   │   │       └── page.tsx          # Resume specific session
    │   │   │   └── facet/                    
    │   │   │       └── [facetId]/            
    │   │   │           └── page.tsx          # Learn specific facet
    │   │   │
    │   │   ├── review/                       # Spaced repetition module
    │   │   │   ├── page.tsx                  # Review dashboard - due cards
    │   │   │   ├── session/                  
    │   │   │   │   └── page.tsx              # Active review session
    │   │   │   └── forecast/                 
    │   │   │       └── page.tsx              # Review forecast calendar
    │   │   │
    │   │   ├── content/                      # Content browsing
    │   │   │   ├── page.tsx                  # Content tree explorer
    │   │   │   ├── topic/                    
    │   │   │   │   └── [topicId]/            
    │   │   │   │       └── page.tsx          # Topic with subtopics
    │   │   │   ├── subtopic/                 
    │   │   │   │   └── [subtopicId]/         
    │   │   │   │       └── page.tsx          # Subtopic with leaves
    │   │   │   └── search/                   
    │   │   │       └── page.tsx              # Content search
    │   │   │
    │   │   ├── progress/                     # Progress tracking
    │   │   │   ├── page.tsx                  # Overall progress dashboard
    │   │   │   ├── analytics/                
    │   │   │   │   └── page.tsx              # Detailed analytics charts
    │   │   │   └── achievements/             
    │   │   │       └── page.tsx              # Achievements gallery
    │   │   │
    │   │   └── settings/                     # User settings
    │   │       ├── page.tsx                  # Settings overview
    │   │       ├── profile/                  
    │   │       │   └── page.tsx              # Profile settings
    │   │       ├── learning/                 
    │   │       │   └── page.tsx              # Learning preferences
    │   │       └── notifications/            
    │   │           └── page.tsx              # Notification preferences
    │   │
    │   ├── api/                              # API routes for BFF pattern
    │   │   ├── auth/                         
    │   │   │   └── refresh/                  
    │   │   │       └── route.ts              # Token refresh endpoint
    │   │   └── events/                       
    │   │       └── route.ts                  # Analytics event collector
    │   │
    │   ├── layout.tsx                        # Root layout
    │   ├── error.tsx                         # Error boundary
    │   ├── not-found.tsx                     # 404 page
    │   └── providers.tsx                     # App-level providers
    │
    ├── core/                                  # Business Logic Layer
    │   ├── domain/                           
    │   │   ├── entities/                     # Domain models matching backend
    │   │   │   ├── User.ts                   # User entity with methods
    │   │   │   ├── Question.ts               # Question with all types (MCQ, Theory, Scenario)
    │   │   │   ├── Session.ts                # Learning session entity
    │   │   │   ├── SpacedRepetitionCard.ts   # SR card with algorithm
    │   │   │   ├── ContentNode.ts            # Topic/Subtopic/Leaf/Facet hierarchy
    │   │   │   ├── Progress.ts               # User progress entity
    │   │   │   └── Achievement.ts            # Achievement entity
    │   │   │
    │   │   ├── value-objects/                # Value objects
    │   │   │   ├── Difficulty.ts             # Easy/Medium/Hard/VeryHard enum
    │   │   │   ├── MasteryLevel.ts           # Mastery level calculation
    │   │   │   ├── QuestionType.ts           # MCQ/Theory/Scenario types
    │   │   │   └── ContentLevel.ts           # Topic/Subtopic/Leaf/Facet levels
    │   │   │
    │   │   └── repositories/                 # Repository interfaces
    │   │       ├── IAuthRepository.ts        # Auth operations interface
    │   │       ├── IQuestionRepository.ts    # Question CRUD interface
    │   │       ├── ISessionRepository.ts     # Session management interface
    │   │       ├── IProgressRepository.ts    # Progress tracking interface
    │   │       └── IContentRepository.ts     # Content tree interface
    │   │
    │   ├── use-cases/                        # Business operations
    │   │   ├── auth/                         
    │   │   │   ├── LoginUseCase.ts          # Handle login flow
    │   │   │   ├── RegisterUseCase.ts       # Handle registration
    │   │   │   └── RefreshTokenUseCase.ts   # Token refresh logic
    │   │   │
    │   │   ├── learning/                     
    │   │   │   ├── StartSessionUseCase.ts   # Initialize learning session
    │   │   │   ├── GetNextQuestionUseCase.ts # Smart question selection
    │   │   │   ├── SubmitAnswerUseCase.ts   # Process answer submission
    │   │   │   └── EndSessionUseCase.ts     # Finalize session
    │   │   │
    │   │   ├── review/                       
    │   │   │   ├── GetDueCardsUseCase.ts    # Get cards for review
    │   │   │   ├── ReviewCardUseCase.ts     # Process card review
    │   │   │   └── CalculateIntervalUseCase.ts # SR algorithm implementation
    │   │   │
    │   │   └── analytics/                    
    │   │       ├── TrackEventUseCase.ts     # Event tracking
    │   │       └── GetInsightsUseCase.ts    # Analytics insights
    │   │
    │   └── services/                         # Domain services
    │       ├── SpacedRepetitionService.ts   # SR algorithm (SM-2)
    │       ├── MasteryCalculator.ts         # Mastery score calculation
    │       └── StreakTracker.ts             # Streak calculation
    │
    ├── infrastructure/                       # External services layer
    │   ├── api/                             
    │   │   ├── client/                      
    │   │   │   ├── axiosInstance.ts         # Axios configuration
    │   │   │   ├── interceptors/            
    │   │   │   │   ├── authInterceptor.ts   # Add auth token
    │   │   │   │   └── errorInterceptor.ts  # Global error handling
    │   │   │   └── endpoints/                # API endpoint definitions
    │   │   │       ├── authEndpoints.ts     # Auth API calls
    │   │   │       ├── learningEndpoints.ts # Learning API calls
    │   │   │       └── contentEndpoints.ts  # Content API calls
    │   │   │
    │   │   ├── repositories/                 # Repository implementations
    │   │   │   ├── AuthRepository.ts        # Implements IAuthRepository
    │   │   │   ├── QuestionRepository.ts    # Implements IQuestionRepository
    │   │   │   ├── SessionRepository.ts     # Implements ISessionRepository
    │   │   │   ├── ProgressRepository.ts    # Implements IProgressRepository
    │   │   │   └── ContentRepository.ts     # Implements IContentRepository
    │   │   │
    │   │   └── mappers/                      # DTO ↔ Domain mappers
    │   │       ├── QuestionMapper.ts        # Map question DTOs
    │   │       ├── UserMapper.ts            # Map user DTOs
    │   │       └── ContentMapper.ts         # Map content DTOs
    │   │
    │   ├── store/                            # Redux store setup
    │   │   ├── index.ts                     # Store configuration
    │   │   ├── hooks.ts                     # Typed hooks
    │   │   ├── slices/                      
    │   │   │   ├── authSlice.ts            # Auth state (user, token)
    │   │   │   ├── sessionSlice.ts         # Active session state
    │   │   │   ├── reviewSlice.ts          # Review queue state
    │   │   │   ├── contentSlice.ts         # Content tree cache
    │   │   │   └── uiSlice.ts              # UI state (modals, toasts)
    │   │   └── middleware/                   
    │   │       ├── analyticsMiddleware.ts  # Track Redux actions
    │   │       └── persistMiddleware.ts    # Persist to localStorage
    │   │
    │   ├── cache/                           # Caching layer
    │   │   ├── QueryClient.ts              # React Query setup
    │   │   ├── queryKeys.ts                # Centralized query keys
    │   │   └── mutations/                   
    │   │       ├── learningMutations.ts    # Learning mutations
    │   │       └── authMutations.ts        # Auth mutations
    │   │
    │   └── monitoring/                      # Monitoring & Analytics
    │       ├── sentry.ts                   # Error tracking setup
    │       ├── analytics/                   
    │       │   ├── GoogleAnalytics.ts      # GA4 implementation
    │       │   ├── MixpanelClient.ts       # Product analytics
    │       │   └── EventTracker.ts         # Unified event interface
    │       └── performance.ts              # Web vitals tracking
    │
    ├── presentation/                        # UI Layer
    │   ├── components/                     
    │   │   ├── common/                     # Shared UI components
    │   │   │   ├── Button/                 
    │   │   │   │   ├── Button.tsx         # Button component
    │   │   │   │   ├── Button.stories.tsx # Storybook stories
    │   │   │   │   └── Button.test.tsx    # Component tests
    │   │   │   ├── Card/                   
    │   │   │   ├── Modal/                  
    │   │   │   ├── Form/                   
    │   │   │   │   ├── Input.tsx          
    │   │   │   │   ├── Select.tsx         
    │   │   │   │   └── FormField.tsx      
    │   │   │   └── Layout/                 
    │   │   │       ├── Header.tsx         
    │   │   │       ├── Sidebar.tsx        
    │   │   │       └── Footer.tsx         
    │   │   │
    │   │   └── features/                   # Feature-specific components
    │   │       ├── learning/               
    │   │       │   ├── QuestionCard/      
    │   │       │   │   ├── QuestionCard.tsx        # Question display
    │   │       │   │   ├── MCQQuestion.tsx         # MCQ specific
    │   │       │   │   ├── TheoryQuestion.tsx      # Theory specific
    │   │       │   │   └── ScenarioQuestion.tsx    # Scenario specific
    │   │       │   ├── SessionTimer.tsx            # Session timer
    │   │       │   └── HintSystem.tsx              # Progressive hints
    │   │       │
    │   │       ├── review/                 
    │   │       │   ├── FlashCard.tsx              # Flashcard with flip
    │   │       │   ├── ReviewControls.tsx         # Rating buttons
    │   │       │   ├── ReviewQueue.tsx            # Queue display
    │   │       │   └── ReviewStats.tsx            # Session stats
    │   │       │
    │   │       ├── progress/               
    │   │       │   ├── MasteryChart.tsx           # Mastery visualization
    │   │       │   ├── StreakCalendar.tsx         # GitHub-style calendar
    │   │       │   ├── PerformanceTrends.tsx      # Performance charts
    │   │       │   └── AchievementCard.tsx        # Achievement display
    │   │       │
    │   │       └── content/                
    │   │           ├── ContentTree.tsx            # Tree navigator
    │   │           ├── ContentSearch.tsx          # Search interface
    │   │           └── FacetCard.tsx              # Facet preview
    │   │
    │   ├── hooks/                          # Custom hooks
    │   │   ├── api/                        # API hooks wrapping React Query
    │   │   │   ├── useAuth.ts             # Auth operations
    │   │   │   ├── useQuestions.ts        # Question fetching
    │   │   │   ├── useSession.ts          # Session management
    │   │   │   ├── useProgress.ts         # Progress tracking
    │   │   │   └── useContent.ts          # Content operations
    │   │   │
    │   │   ├── common/                     # Utility hooks
    │   │   │   ├── useDebounce.ts        # Debounce hook
    │   │   │   ├── useLocalStorage.ts    # LocalStorage hook
    │   │   │   ├── useKeyboard.ts        # Keyboard shortcuts
    │   │   │   └── useMediaQuery.ts      # Responsive queries
    │   │   │
    │   │   └── analytics/                  # Analytics hooks
    │   │       ├── usePageView.ts        # Track page views
    │   │       └── useEventTracker.ts    # Track events
    │   │
    │   ├── providers/                      # Context providers
    │   │   ├── AuthProvider.tsx          # Auth context
    │   │   ├── ThemeProvider.tsx         # Theme context
    │   │   ├── QueryProvider.tsx         # React Query provider
    │   │   └── AnalyticsProvider.tsx     # Analytics context
    │   │
    │   └── styles/                         # Styling
    │       ├── globals.css                # Global styles
    │       ├── variables.css              # CSS variables
    │       └── theme/                     
    │           ├── colors.ts              # Color palette
    │           ├── typography.ts         # Typography config
    │           └── mui-theme.ts          # MUI theme config
    │
    ├── shared/                             # Shared utilities
    │   ├── constants/                     
    │   │   ├── api.constants.ts         # API URLs, keys
    │   │   ├── app.constants.ts         # App configuration
    │   │   └── routes.constants.ts      # Route definitions
    │   │
    │   ├── types/                         # TypeScript definitions
    │   │   ├── api.types.ts             # Generated from OpenAPI
    │   │   ├── app.types.ts             # App-specific types
    │   │   └── vendor.d.ts              # Third-party types
    │   │
    │   ├── utils/                         # Utility functions
    │   │   ├── validation/                
    │   │   │   ├── schemas.ts           # Yup schemas
    │   │   │   └── validators.ts        # Custom validators
    │   │   ├── formatters/               
    │   │   │   ├── date.ts              # Date formatting
    │   │   │   └── number.ts            # Number formatting
    │   │   └── helpers/                   
    │   │       ├── storage.ts           # Storage helpers
    │   │       └── errors.ts            # Error utilities
    │   │
    │   └── config/                        # Configuration
    │       ├── env.ts                   # Environment config
    │       └── features.ts              # Feature flags
    │
    ├── tests/                             # Test suites
    │   ├── unit/                         # Unit tests
    │   │   ├── domain/                  
    │   │   └── utils/                   
    │   ├── integration/                  # Integration tests
    │   │   └── api/                     
    │   └── e2e/                          # End-to-end tests
    │       ├── flows/                   
    │       │   ├── auth.spec.ts        # Auth flow
    │       │   ├── learning.spec.ts    # Learning flow
    │       │   └── review.spec.ts      # Review flow
    │       └── fixtures/                # Test data
    │
    ├── public/                           # Static assets
    │   ├── images/                      
    │   ├── icons/                       
    │   └── locales/                     # i18n files
    │       ├── en/                      
    │       └── vi/                      
    │
    ├── scripts/                          # Build & dev scripts
    │   ├── generate-types.ts           # Generate TS from OpenAPI
    │   └── analyze-bundle.js           # Bundle analysis
    │
    └── docs/                            # Documentation
        ├── architecture.md              # Architecture decisions
        ├── conventions.md               # Coding conventions
        └── deployment.md                # Deployment guide

### Key Implementation Notes for Team

1.  **Authentication Flow**: Token stored in memory first, localStorage as backup. Refresh token rotation implemented.
2.  **State Management**: Redux for global state, React Query for server state. No duplication.
3.  **API Layer**: All API calls go through repositories. Use mappers for DTO conversion.
4.  **Error Handling**: Global error boundary + interceptor for API errors + toast notifications.
5.  **Performance**: Code splitting by route, lazy load heavy components, virtualize long lists.
6.  **Testing Strategy**: Unit test business logic, integration test API calls, E2E test critical flows.
7.  **Analytics**: Every user action tracked with context. Session replay for debugging.
8.  **Accessibility**: ARIA labels, keyboard navigation, screen reader support.
9.  **Mobile First**: Responsive design, touch gestures for flashcards, PWA capabilities.
10.  **Offline Support**: Cache reviewed cards, sync when online (Phase 2).

Retry

---

