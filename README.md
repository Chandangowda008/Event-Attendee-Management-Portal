# MeraEvents - Event & Attendee Management Portal

A production-quality, full-stack event management dashboard built with modern React patterns and excellent UX polish.

![Event Management Portal](https://via.placeholder.com/800x400?text=MeraEvents+Dashboard)

## 🚀 Project Overview

MeraEvents is a clean, scalable event management application that demonstrates strong data modeling, modern React patterns, and enterprise-grade code quality. It allows users to create events, manage attendees, and track registrations with a beautiful, responsive UI.

### Key Features

- ✅ **Event Management**: Create, view, and delete events
- ✅ **Attendee Registration**: Register attendees with capacity limits
- ✅ **Real-time Updates**: Optimistic UI with TanStack Query
- ✅ **Form Validation**: Zod schema validation with inline errors
- ✅ **Loading States**: Skeleton loaders for smooth UX
- ✅ **Error Handling**: Comprehensive error boundaries and messages
- ✅ **Toast Notifications**: Success/error feedback with Sonner
- ✅ **Responsive Design**: Mobile-first, works on all devices

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe JavaScript |
| [Prisma](https://www.prisma.io/) | Database ORM with SQLite |
| [TanStack Query](https://tanstack.com/query) | Data fetching & caching |
| [React Hook Form](https://react-hook-form.com/) | Form state management |
| [Zod](https://zod.dev/) | Schema validation |
| [Shadcn/UI](https://ui.shadcn.com/) | UI component library |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS |
| [Sonner](https://sonner.emilkowal.ski/) | Toast notifications |

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Dashboard (Event list)
│   ├── layout.tsx               # Root layout with providers
│   ├── events/
│   │   ├── new/page.tsx         # Create event page
│   │   └── [id]/page.tsx        # Event details + attendees
│   └── api/
│       ├── events/
│       │   ├── route.ts         # GET all, POST create
│       │   └── [id]/route.ts    # GET one, DELETE
│       └── attendees/
│           └── route.ts         # POST register, DELETE remove
├── components/
│   ├── EventForm.tsx            # Event creation form
│   ├── AttendeeForm.tsx         # Attendee registration form
│   ├── EventCard.tsx            # Event summary card
│   ├── EmptyState.tsx           # Empty state component
│   ├── LoadingSkeleton.tsx      # Loading skeletons
│   ├── ErrorBoundary.tsx        # Error handling
│   └── ui/                      # Shadcn/UI components
├── lib/
│   ├── prisma.ts                # Prisma client singleton
│   ├── queryClient.ts           # TanStack Query setup
│   ├── providers.tsx            # App providers wrapper
│   └── utils.ts                 # Utility functions
├── validators/
│   ├── event.schema.ts          # Event Zod schemas
│   └── attendee.schema.ts       # Attendee Zod schemas
└── prisma/
    ├── schema.prisma            # Database schema
    └── migrations/              # Database migrations
```

## 🗃️ Database Schema

```prisma
model Event {
  id          String     @id @default(cuid())
  title       String
  description String
  date        DateTime
  capacity    Int
  attendees   Attendee[]
  createdAt   DateTime   @default(now())
}

model Attendee {
  id        String   @id @default(cuid())
  name      String
  email     String
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
}
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd meraevents
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # .env file is already configured for SQLite
   # DATABASE_URL="file:./dev.db"
   ```

4. **Run Prisma migrations**
   ```bash
   npx prisma migrate dev
   ```

5. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open the app**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Useful Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npx prisma studio    # Open Prisma Studio (DB GUI)
npx prisma migrate dev --name <name>  # Create migration
npx prisma db push   # Push schema changes (dev only)
npx prisma generate  # Regenerate Prisma Client
```

## 📸 Screenshots

### Dashboard - Event List
![Dashboard](https://via.placeholder.com/800x400?text=Events+Dashboard)

### Create Event
![Create Event](https://via.placeholder.com/800x400?text=Create+Event+Form)

### Event Details
![Event Details](https://via.placeholder.com/800x400?text=Event+Details+%26+Attendees)

## ✅ Feature Checklist

### Core Features
- [x] Event CRUD (Create, Read, Delete)
- [x] Attendee registration with capacity limits
- [x] Duplicate registration prevention
- [x] Cascade delete (events → attendees)

### Data Fetching
- [x] TanStack Query integration
- [x] Optimistic updates for event creation
- [x] Cache invalidation on mutations
- [x] Error rollback on failed mutations

### Forms
- [x] React Hook Form integration
- [x] Zod schema validation
- [x] Inline validation errors
- [x] Loading states on submit

### UX/UI
- [x] Skeleton loading states
- [x] Empty state components
- [x] Error boundary with retry
- [x] Toast notifications (success/error)
- [x] Responsive design
- [x] Accessible components (Shadcn/UI)

### Code Quality
- [x] TypeScript strict mode
- [x] ESLint configuration
- [x] Clean folder structure
- [x] Reusable components
- [x] Proper error handling
- [x] Comments and documentation

## 🔒 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | Fetch all events |
| POST | `/api/events` | Create new event |
| GET | `/api/events/[id]` | Fetch event with attendees |
| DELETE | `/api/events/[id]` | Delete event |
| POST | `/api/attendees` | Register attendee |
| DELETE | `/api/attendees?id=xxx` | Remove attendee |

## 🎯 Best Practices Demonstrated

1. **Data Modeling**: Proper relational schema with Prisma
2. **Type Safety**: Full TypeScript coverage with Zod validation
3. **State Management**: TanStack Query for server state
4. **Form Handling**: React Hook Form with schema validation
5. **Error Handling**: Comprehensive try/catch with meaningful messages
6. **Loading UX**: Skeleton loaders that match content layout
7. **Component Architecture**: Reusable, composable components
8. **API Design**: RESTful endpoints with proper status codes

## 📝 License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

---

Built with ❤️ using Next.js, Prisma, and modern React patterns.
