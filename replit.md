# Overview

CapyUniverse is a modern web application that provides an ecosystem of AI-powered tools with an integrated intelligent agent system. The platform offers over 50+ AI tools across various categories like Legal, Education, Marketing, Productivity, Health, Data Analysis, Chatbots, Career, Development, and Business. The application features a mobile-first design with a capybara-themed interface that emphasizes user-friendly interactions and premium AI capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing with mobile-first navigation
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component system for accessibility and consistency
- **Styling**: Tailwind CSS with custom CSS variables for theming, featuring dark mode support and gradient designs
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database Integration**: Drizzle ORM with PostgreSQL support for type-safe database operations
- **Development**: Hot module replacement and middleware logging for development experience
- **Production**: esbuild for server bundling and static file serving

## Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM with schema-first approach
- **ORM**: Drizzle with Zod integration for runtime schema validation
- **Schema Design**: Three main entities - users, tools, and favorites with proper relationships
- **Migration System**: Drizzle Kit for database schema migrations and version control

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User System**: Username/password authentication with API key support for tool access
- **Preferences**: User-specific settings for theme, notifications, and language preferences
- **Security**: Environment-based database URL configuration and secure session handling

## External Dependencies
- **Database**: PostgreSQL via Neon Database (@neondatabase/serverless) for serverless database connections
- **UI Library**: Comprehensive Radix UI component suite for accessible UI primitives
- **Icons**: Lucide React for consistent iconography throughout the application
- **Utilities**: date-fns for date manipulation, clsx and tailwind-merge for className management
- **Development**: Replit-specific plugins for development environment integration
- **PWA Support**: Service worker implementation for offline capabilities and app-like experience

## Key Design Patterns
- **Component Architecture**: Modular component design with separation of mobile and desktop layouts
- **API Design**: RESTful endpoints with proper HTTP methods and status codes
- **Error Handling**: Comprehensive error boundaries and user feedback systems
- **Responsive Design**: Mobile-first approach with bottom navigation and touch-friendly interactions
- **Performance**: Lazy loading, code splitting, and optimized bundle sizes for fast load times