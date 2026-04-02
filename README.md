# Jetline Cargo - Package Tracking System

A modern, production-ready package tracking and management system built with React, TypeScript, Tailwind CSS, and Supabase.

## Overview

Jetline Cargo is a comprehensive shipping and logistics tracking platform featuring:
- **Public Tracking Portal** - Real-time package tracking with detailed information
- **Admin Dashboard** - Complete shipment management with create, edit, and delete functionality
- **Secure Authentication** - Email/password authentication with session management
- **Scalable Database** - PostgreSQL with Row Level Security and optimized queries

## Features

### For Customers
- Search packages by consignment number
- View complete shipment details (sender, receiver, package info, weight)
- Track package journey through interactive timeline
- See location updates and status changes in real-time
- Responsive design for mobile and desktop

### For Admins
- Secure login with email/password authentication
- Create new shipments with complete details
- Edit existing shipments and update status
- Delete shipments when necessary
- View all shipments in organized dashboard table
- Status management (pending, processing, in-transit, out-for-delivery, delivered)

## Quick Start

### Prerequisites
- Node.js 16+ and npm
- Supabase account with database

### Installation

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**

   Update `.env` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Admin Portal

### Login Credentials
- **Email:** `admin@jetlinecargo.com`
- **Password:** `JetlineAdmin2024!`

### Access the Admin Portal
1. Click "Admin? Login here" on the home page
2. Enter the credentials above
3. Manage shipments from the dashboard

## Demo Tracking Numbers

Test the tracking system with these pre-loaded shipments:

| Consignment | From | To | Status |
|---|---|---|---|
| JLC2024001 | New York, NY | Los Angeles, CA | In Transit |
| JLC2024002 | San Francisco, CA | Seattle, WA | Out for Delivery |
| JLC2024003 | Chicago, IL | Miami, FL | Delivered |

## Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Vite** - Build tool
- **Lucide React** - Icon library

### Backend & Database
- **Supabase** - PostgreSQL database & authentication
- **Row Level Security (RLS)** - Data protection
- **Foreign Keys** - Data integrity
- **Indexes** - Query optimization

## Database Schema

### shipments
- `id` (uuid) - Primary key
- `consignment_number` (text, unique) - Tracking number
- `sender_name`, `sender_address` - Origin
- `receiver_name`, `receiver_address` - Destination
- `package_description` (text) - Contents
- `weight` (numeric) - In kg
- `status` (text) - Current status
- `estimated_delivery` (timestamptz) - Expected delivery
- `created_at` (timestamptz) - Creation date

### tracking_events
- `id` (uuid) - Primary key
- `shipment_id` (uuid) - Foreign key
- `location` (text) - Checkpoint location
- `status` (text) - Status at checkpoint
- `description` (text) - Event details
- `event_time` (timestamptz) - When event occurred
- `created_at` (timestamptz) - Record creation

### admin_users
- `id` (uuid) - User ID (from auth.users)
- `email` (text, unique) - Admin email
- `created_at` (timestamptz) - Account creation

## Project Structure

```
src/
├── components/
│   ├── AdminDashboard.tsx    # Admin management interface
│   ├── Header.tsx            # Navigation header
│   ├── LoginPage.tsx         # Admin login
│   ├── NotFound.tsx          # 404 state
│   ├── PublishedShowcase.tsx # Feature showcase
│   ├── TrackingForm.tsx      # Search form
│   ├── TrackingResults.tsx   # Timeline display
├── services/
│   └── trackingService.ts    # Database queries
├── lib/
│   └── supabase.ts           # Supabase client
├── types/
│   └── database.ts           # TypeScript interfaces
├── App.tsx                   # Main component
└── index.css                 # Global styles
```

## Security

- **Row Level Security (RLS)** enabled on all tables
- **Public read access** for shipment tracking
- **Admin-only write access** for data management
- **Encrypted passwords** via Supabase Auth
- **Foreign key constraints** prevent data inconsistency
- **Unique constraints** prevent duplicate shipments

## Performance

- Optimized database indexes on frequently queried columns
- Efficient React rendering with hooks
- Lazy loading of tracking data
- Fast API response times
- Minimal bundle size with Vite

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type checking
```

## Admin Setup

To create additional admin users, use the Supabase dashboard:

1. Go to your Supabase project dashboard
2. Navigate to Authentication > Users
3. Create a new user with email/password
4. Add the user to the `admin_users` table with their user ID

## Deployment

Build the project for production:

```bash
npm run build
```

Deploy the `dist/` directory to your hosting platform (Vercel, Netlify, etc.).

## Future Enhancements

- Tracking event creation in admin dashboard
- Email notifications for status updates
- Advanced search and filtering
- Analytics and reporting
- Mobile app
- SMS tracking updates
- External shipping provider integration

## Support

For questions or issues:
- **Email:** support@jetlinecargo.com
- **Documentation:** See PUBLISHED.md

## License

© 2024 Jetline Cargo. All rights reserved.

---

**Status:** Production Ready ✓
# jl
