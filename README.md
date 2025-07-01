# LMS Admin Dashboard

A comprehensive Learning Management System (LMS) admin dashboard built with React, TypeScript, and Tailwind CSS. This production-ready application provides powerful tools for managing users, courses, enrollments, and content moderation.

## 🚀 Features

### Core Functionality
- **User Management**: Create, edit, delete, and manage user accounts with role-based access control
- **Course Management**: Full CRUD operations for courses with instructor assignment
- **Enrollment Tracking**: Monitor student enrollments with advanced filtering and progress tracking
- **Analytics Dashboard**: Real-time insights with interactive charts and key performance metrics
- **Content Moderation**: Approve, reject, or flag user-generated content
- **Notification System**: Send targeted announcements to users or groups
- **Audit Logging**: Track all administrative activities for accountability
- **Authentication**: Secure JWT-based authentication with role-based permissions

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Mobile-first approach with tailored layouts for all devices
- **Real-time Updates**: Live data updates and notifications
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Performance Optimized**: Lazy loading, memoization, and efficient state management
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation support

## 🎨 Design System

### Visual Design
- **Modern Glassmorphism**: Subtle transparency effects with backdrop blur
- **Color System**: Comprehensive palette with primary, secondary, and semantic colors
- **Typography**: Clear hierarchy with proper contrast ratios
- **Animations**: Smooth micro-interactions and transitions
- **Responsive Grid**: Flexible layouts that adapt to all screen sizes

### UI Components
- **Reusable Components**: Modular design with consistent styling
- **Interactive Elements**: Hover states, loading indicators, and feedback
- **Data Visualization**: Charts and graphs for analytics display
- **Form Controls**: Accessible forms with validation and error states

## 🏗️ Architecture

### Project Structure
```
src/
├── types/           # TypeScript interfaces and types
├── services/        # API service layer with error handling
├── hooks/           # Custom React hooks for data fetching
├── context/         # React context providers for global state
├── components/      # Reusable UI components
│   ├── ui/          # Base UI components
│   ├── auth/        # Authentication components
│   ├── dashboard/   # Dashboard-specific components
│   └── users/       # User management components
├── utils/           # Utility functions and helpers
└── App.tsx          # Main application component
```

### API Integration
- **Service Layer**: Clean separation between UI and API logic
- **Error Handling**: Centralized error management with user-friendly messages
- **Type Safety**: Full TypeScript coverage for API responses
- **Request Management**: Optimized caching and request deduplication

## 🛠️ Technology Stack

- **React 18**: Latest React features with hooks and concurrent rendering
- **TypeScript**: Type-safe development with excellent IDE support
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Beautiful, consistent icons
- **Vite**: Fast development server and build tool

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Modern web browser

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Demo Credentials
```
Email: admin@lms.com
Password: admin123
```

## 📡 API Endpoints

### Authentication
```
POST /api/auth/login        # User login
POST /api/auth/logout       # User logout
POST /api/auth/refresh      # Refresh JWT token
```

### User Management
```
GET    /api/users           # Get all users with filtering
GET    /api/users/:id       # Get user by ID
POST   /api/users           # Create new user
PUT    /api/users/:id       # Update user
DELETE /api/users/:id       # Delete user
PATCH  /api/users/:id/block # Block user account
PATCH  /api/users/:id/unblock # Unblock user account
```

### Course Management
```
GET    /api/courses         # Get all courses
GET    /api/courses/:id     # Get course by ID
POST   /api/courses         # Create new course
PUT    /api/courses/:id     # Update course
DELETE /api/courses/:id     # Delete course
PATCH  /api/courses/:id/assign-instructor # Assign instructor
```

### Analytics
```
GET /api/analytics/dashboard # Dashboard overview data
GET /api/analytics/users     # User analytics
GET /api/analytics/courses   # Course analytics
GET /api/analytics/revenue   # Revenue analytics
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Fine-grained permissions system
- **Input Validation**: Client and server-side validation
- **XSS Prevention**: Sanitized user input and secure rendering
- **CSRF Protection**: Cross-site request forgery prevention

## 📊 Sample Data Structures

### User Object
```typescript
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'teacher' | 'student';
  status: 'active' | 'blocked' | 'inactive';
  avatar?: string;
  createdAt: string;
  lastLogin?: string;
  profileComplete: boolean;
}
```

### Course Object
```typescript
interface Course {
  id: string;
  title: string;
  description: string;
  instructor: User;
  thumbnail?: string;
  category: string;
  status: 'draft' | 'published' | 'archived';
  price: number;
  duration: number;
  enrollmentCount: number;
  createdAt: string;
  updatedAt: string;
}
```

## 🎯 Deployment

### Environment Variables
```bash
VITE_API_BASE_URL=your_api_url
VITE_APP_NAME=LMS Admin Dashboard
```

### Build Commands
```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 🤝 Contributing

This project follows modern React and TypeScript best practices:
- Component composition over inheritance
- Custom hooks for logic reuse
- TypeScript for type safety
- Tailwind for consistent styling
- Clean code principles

## 📝 License

This project is built for educational and demonstration purposes. Feel free to use it as a starting point for your own LMS admin dashboard.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS.