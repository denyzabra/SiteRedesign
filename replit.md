# LogosAfrica Web Services - Replit Project Guide

## Overview

This is a modern full-stack web application for LogosAfrica Web Services, a professional IT service provider based in Kampala, Uganda. The application serves as a company website showcasing web design, hosting, email solutions, logo design, digital marketing, and domain registration services. It features an AI-powered chat widget for customer support and a contact form system.

## User Preferences

Preferred communication style: Simple, everyday language.
Design preferences: Modern, professional designs with beautiful tech imagery and smooth animations while maintaining existing brand colors and content.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: Tailwind CSS with shadcn/ui component library
- **Styling**: Custom CSS variables for brand colors (purple primary, green accent)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API endpoints
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **AI Integration**: OpenAI GPT-4o for chat functionality
- **Session Management**: In-memory storage with plans for PostgreSQL sessions

## Key Components

### Frontend Components
- **Layout Components**: Header with navigation, Footer with contact info and social links
- **Section Components**: Hero, Services, Process, Testimonials, CTA sections
- **Interactive Features**: AI Chat Widget, Contact Form
- **UI Library**: Complete shadcn/ui component suite (buttons, cards, dialogs, forms, etc.)

### Backend Services
- **API Routes**: `/api/chat` for AI interactions, `/api/contact` for form submissions
- **Database Layer**: User schema with authentication ready (currently using in-memory storage)
- **AI Service**: OpenAI integration with company knowledge base for contextual responses

### Database Schema
- **Users Table**: ID (UUID), username, password (ready for authentication implementation)
- **Migration System**: Drizzle-kit for database schema management

## Data Flow

1. **Client Requests**: React components make API calls using TanStack Query
2. **API Processing**: Express routes handle business logic and data validation
3. **AI Chat Flow**: User messages → OpenAI API → Contextual responses with company info
4. **Contact Form Flow**: Form data → Validation → Email notification (to be implemented)
5. **Database Operations**: Drizzle ORM handles all database interactions

## External Dependencies

### AI & APIs
- **OpenAI API**: For intelligent chat responses with company knowledge
- **Neon Database**: Serverless PostgreSQL hosting

### Frontend Libraries
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Icon library
- **React Hook Form**: Form state management
- **Zod**: Runtime type validation

### Development Tools
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast bundling for production
- **TSX**: TypeScript execution for development

## Deployment Strategy

### Development Environment
- **Dev Server**: `npm run dev` runs both frontend (Vite) and backend (Express) concurrently
- **Hot Reload**: Vite HMR for frontend, tsx watch mode for backend
- **Error Handling**: Replit error overlay for development debugging

### Production Build
- **Frontend**: Vite builds optimized static assets to `dist/public`
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Static Serving**: Express serves built frontend assets in production

### Environment Configuration
- **Database**: `DATABASE_URL` for Neon PostgreSQL connection
- **AI Service**: `OPENAI_API_KEY` for chat functionality
- **Node Environment**: `NODE_ENV` for development/production switching

### Key Features
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **SEO Optimized**: Meta tags and semantic HTML structure
- **Performance**: Lazy loading, optimized images, efficient bundling
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Brand Consistency**: Custom color scheme matching company branding

The application is designed to be easily maintainable and scalable, with clear separation of concerns between frontend presentation, backend logic, and data persistence layers.