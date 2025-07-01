// Application constants and configuration
export const APP_CONFIG = {
  name: 'LMS Admin Dashboard',
  version: '1.0.0',
  apiUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
};

export const USER_ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
} as const;

export const USER_STATUS = {
  ACTIVE: 'active',
  BLOCKED: 'blocked',
  INACTIVE: 'inactive',
} as const;

export const COURSE_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
} as const;

export const CONTENT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  FLAGGED: 'flagged',
} as const;

export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
} as const;

// API endpoint constants
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  
  // Users
  USERS: '/users',
  USER_BY_ID: (id: string) => `/users/${id}`,
  BLOCK_USER: (id: string) => `/users/${id}/block`,
  UNBLOCK_USER: (id: string) => `/users/${id}/unblock`,
  
  // Courses
  COURSES: '/courses',
  COURSE_BY_ID: (id: string) => `/courses/${id}`,
  ASSIGN_INSTRUCTOR: (id: string) => `/courses/${id}/assign-instructor`,
  
  // Enrollments
  ENROLLMENTS: '/enrollments',
  ENROLLMENT_PROGRESS: (id: string) => `/enrollments/${id}/progress`,
  
  // Content
  PENDING_CONTENT: '/content/pending',
  APPROVE_CONTENT: (id: string) => `/content/${id}/approve`,
  REJECT_CONTENT: (id: string) => `/content/${id}/reject`,
  FLAG_CONTENT: (id: string) => `/content/${id}/flag`,
  
  // Notifications
  NOTIFICATIONS: '/notifications',
  SEND_NOTIFICATION: (id: string) => `/notifications/${id}/send`,
  
  // Analytics
  DASHBOARD_ANALYTICS: '/analytics/dashboard',
  USER_ANALYTICS: '/analytics/users',
  COURSE_ANALYTICS: '/analytics/courses',
  REVENUE_ANALYTICS: '/analytics/revenue',
  
  // Audit Logs
  AUDIT_LOGS: '/audit-logs',
};

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

// Date format constants
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_WITH_TIME: 'MMM dd, yyyy HH:mm',
  API: 'yyyy-MM-dd',
  ISO: 'yyyy-MM-dd\'T\'HH:mm:ss.SSSxxx',
};

// Validation constants
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
};

// UI Constants
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
};

export const COLORS = {
  PRIMARY: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
  },
  SECONDARY: {
    50: '#f5f3ff',
    500: '#8b5cf6',
    600: '#7c3aed',
    700: '#6d28d9',
  },
  SUCCESS: {
    50: '#ecfdf5',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
  },
  WARNING: {
    50: '#fffbeb',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
  },
  ERROR: {
    50: '#fef2f2',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
  },
};