# CMS Blog Platform

A complete, full-featured content management system with blog functionality built with modern web technologies.

## Features

### Core Technologies
- **Next.js 15** - React framework with App Router
- **TypeScript** - 100% type-safe codebase
- **Tailwind CSS** - Utility-first CSS framework

### Authentication & Authorization
- **Better Auth** - Modern authentication solution
- Secure session management
- Role-based access control

### Database & Storage
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Robust relational database
- **MinIO** - Self-hosted object storage (S3-compatible)
- **Sharp** - High-performance image processing

### Background Processing
- **Inngest** - Reliable background job processing
- Async task queues for heavy operations

### Content Management
- **Git-backed versioning** - Track all content changes
- Full content history and rollback capabilities
- Draft and published states

### Monetization
- **Polar.sh integration** - Subscription-based billing
- Pricing tiers:
  - Starter: $99/month
  - Professional: $499/month

### AI Features
- **OpenAI GPT-4 integration**
- AI-powered content suggestions
- Interactive chat interface for content assistance

### Developer Experience
- **Dark mode support** - Full theme customization
- **Vercel Analytics** - Performance monitoring
- **Speed Insights** - Performance optimization
- **Hot reload** - Fast development workflow

### Design System
- **Wren Design System** - 9 custom components
- **shadcn/ui** - 14 pre-built components
- Fully responsive design
- Accessibility-first approach

## Project Structure

```
cms-blog/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   │   ├── wren/        # Custom Wren components
│   │   └── ui/          # shadcn/ui components
│   ├── lib/             # Utility libraries
│   │   ├── openai.ts    # OpenAI integration
│   │   └── polar.ts     # Polar billing integration
│   └── types/           # TypeScript type definitions
├── prisma/
│   └── schema.prisma    # Database schema
└── package.json         # Dependencies and scripts
```

## Tech Stack Details

### Frontend
- React 19
- Next.js 15
- TypeScript 5.x
- Tailwind CSS 3.x
- Radix UI primitives

### Backend
- Next.js API Routes
- Prisma ORM
- PostgreSQL 15+
- MinIO for file storage

### Integrations
- OpenAI API (GPT-4)
- Polar.sh (subscriptions)
- Inngest (background jobs)
- Vercel (deployment & analytics)

## File Count

Total: 67 files
- All TypeScript files with strict type checking
- All React components properly typed
- Complete documentation

## Getting Started

Prerequisites:
- Node.js 18+
- PostgreSQL 14+
- MinIO instance
- OpenAI API key
- Polar.sh account

Installation:
```bash
npm install
npx prisma migrate dev
npm run dev
```

## License

MIT
