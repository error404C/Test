# Overview

This is a complete Telegram bot system with web interface for TikTok engagement services. Users start by joining the bot in Telegram, then access the full web application through a menu button. The system features coin-based purchases, task completion for earning coins, referral program, and admin controls. The bot handles user onboarding, verification, and notifications, while the web app provides the full interface for earning and spending coins.

## Recent Changes (Aug 8, 2025)
- Added complete Telegram bot integration with Telegraf
- Implemented user authentication between bot and web app  
- Created bot commands for balance, tasks, boost, referral, and admin access
- Added channel verification flow for new users
- Integrated web app menu button for seamless user experience
- Setup environment variable configuration for bot token and settings

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with React 18, TypeScript, and Vite as the build tool. It uses a component-based architecture with the following key decisions:

- **UI Framework**: Radix UI components with shadcn/ui for consistent, accessible interface elements
- **Styling**: Tailwind CSS with custom CSS variables for theming, including dark mode support
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

The application follows a mobile-first responsive design with dedicated navigation components for both mobile and desktop views. The component structure separates UI components from page components, with shared hooks for common functionality.

## Backend Architecture

The backend uses Express.js with TypeScript in an ESM module setup. Key architectural decisions include:

- **API Design**: RESTful API with structured route handling and error middleware
- **Database Layer**: Abstracted storage interface pattern allowing for different database implementations
- **Request Logging**: Custom middleware for API request logging and performance monitoring
- **Error Handling**: Centralized error handling with proper HTTP status codes and JSON responses

The server is configured to serve the React application in production while providing API endpoints during development.

## Data Storage Solutions

The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations:

- **ORM Choice**: Drizzle ORM chosen for its TypeScript-first approach and lightweight nature
- **Database Provider**: Neon Database (serverless PostgreSQL) for cloud deployment
- **Schema Design**: Relational design with proper foreign key relationships between users, tasks, purchases, and referrals
- **Migration Strategy**: Drizzle Kit for database migrations and schema management

The database schema includes tables for users, tasks, task completions, purchases, referrals, admin settings, and activity tracking.

## Authentication and Authorization

The application implements a simple authentication model:

- **User Identification**: Uses Telegram user IDs as primary identifiers
- **Admin System**: Role-based access control with admin flags in the user table
- **Session Management**: Basic session handling for user state persistence

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: TypeScript ORM for database operations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Frontend Libraries
- **Radix UI**: Headless UI components for accessibility and customization
- **shadcn/ui**: Pre-built component library based on Radix UI
- **TanStack React Query**: Server state management and data fetching
- **Wouter**: Lightweight routing library for React
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking
- **Tailwind CSS**: Utility-first CSS framework
- **ESBuild**: Fast JavaScript bundler for production builds

### Third-party Integrations
- **Telegram Bot API**: For user authentication and messaging (referenced in mock data)
- **Social Media APIs**: Implied integration for TikTok follower/like services
- **Payment Processing**: Architecture supports future payment integration for coin purchases

The application is designed to be deployed on platforms like Replit with development-specific tooling including runtime error overlays and cartographer integration for enhanced development experience.