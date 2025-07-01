// Core entity types for the LMS system
export interface User {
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

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: User;
  thumbnail?: string;
  category: string;
  status: 'draft' | 'published' | 'archived';
  price: number;
  duration: number; // in hours
  enrollmentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Enrollment {
  id: string;
  student: User;
  course: Course;
  enrolledAt: string;
  progress: number; // 0-100
  status: 'active' | 'completed' | 'dropped';
  completedAt?: string;
}

export interface Content {
  id: string;
  title: string;
  type: 'video' | 'note' | 'discussion' | 'assignment';
  course: Course;
  author: User;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  content: string;
  createdAt: string;
  moderatedAt?: string;
  moderatedBy?: User;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  targetRole?: 'admin' | 'teacher' | 'student';
  targetUsers?: string[]; // user IDs
  createdBy: User;
  createdAt: string;
  sentAt?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  resource: string;
  resourceId: string;
  user: User;
  details: Record<string, any>;
  timestamp: string;
  ipAddress: string;
}

export interface Analytics {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  revenue: number;
  userGrowth: number;
  courseCompletion: number;
  monthlyRevenue: { month: string; amount: number }[];
  usersByRole: { role: string; count: number }[];
  popularCourses: { course: string; enrollments: number }[];
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FilterOptions {
  role?: string;
  status?: string;
  category?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}