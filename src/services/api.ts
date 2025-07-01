// API service layer with proper error handling and TypeScript support
import { 
  User, 
  Course, 
  Enrollment, 
  Content, 
  Notification, 
  AuditLog, 
  Analytics, 
  ApiResponse, 
  PaginatedResponse,
  FilterOptions 
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

// Mock authentication for demo purposes
const mockAuth = {
  login: async (email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check demo credentials
    if (email === 'admin@lms.com' && password === 'admin123') {
      const mockUser: User = {
        id: '1',
        email: 'admin@lms.com',
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
        status: 'active',
        createdAt: '2024-01-01T00:00:00Z',
        profileComplete: true,
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      return {
        data: { user: mockUser, token: mockToken },
        message: 'Login successful',
        success: true,
      };
    } else {
      throw new ApiError(401, 'Invalid credentials');
    }
  },

  logout: async (): Promise<ApiResponse<null>> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      data: null,
      message: 'Logout successful',
      success: true,
    };
  },

  refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const token = localStorage.getItem('token');
    if (token && token.startsWith('mock-jwt-token-')) {
      return {
        data: { token },
        message: 'Token refreshed',
        success: true,
      };
    } else {
      throw new ApiError(401, 'Invalid token');
    }
  },
};

const apiRequest = async <T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> => {
  const token = localStorage.getItem('token');
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      throw new ApiError(response.status, `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Network error occurred');
  }
};

// Authentication API - using mock for demo
export const authApi = {
  login: mockAuth.login,
  logout: mockAuth.logout,
  refreshToken: mockAuth.refreshToken,
};

// User Management API
export const userApi = {
  getUsers: async (filters?: FilterOptions): Promise<PaginatedResponse<User>> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    return apiRequest(`/users?${params.toString()}`);
  },

  getUserById: async (id: string): Promise<ApiResponse<User>> => {
    return apiRequest(`/users/${id}`);
  },

  createUser: async (userData: Omit<User, 'id' | 'createdAt'>): Promise<ApiResponse<User>> => {
    return apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  updateUser: async (id: string, userData: Partial<User>): Promise<ApiResponse<User>> => {
    return apiRequest(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  deleteUser: async (id: string): Promise<ApiResponse<null>> => {
    return apiRequest(`/users/${id}`, { method: 'DELETE' });
  },

  blockUser: async (id: string): Promise<ApiResponse<User>> => {
    return apiRequest(`/users/${id}/block`, { method: 'PATCH' });
  },

  unblockUser: async (id: string): Promise<ApiResponse<User>> => {
    return apiRequest(`/users/${id}/unblock`, { method: 'PATCH' });
  },
};

// Course Management API
export const courseApi = {
  getCourses: async (filters?: FilterOptions): Promise<PaginatedResponse<Course>> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    return apiRequest(`/courses?${params.toString()}`);
  },

  getCourseById: async (id: string): Promise<ApiResponse<Course>> => {
    return apiRequest(`/courses/${id}`);
  },

  createCourse: async (courseData: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Course>> => {
    return apiRequest('/courses', {
      method: 'POST',
      body: JSON.stringify(courseData),
    });
  },

  updateCourse: async (id: string, courseData: Partial<Course>): Promise<ApiResponse<Course>> => {
    return apiRequest(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(courseData),
    });
  },

  deleteCourse: async (id: string): Promise<ApiResponse<null>> => {
    return apiRequest(`/courses/${id}`, { method: 'DELETE' });
  },

  assignInstructor: async (courseId: string, instructorId: string): Promise<ApiResponse<Course>> => {
    return apiRequest(`/courses/${courseId}/assign-instructor`, {
      method: 'PATCH',
      body: JSON.stringify({ instructorId }),
    });
  },
};

// Enrollment API
export const enrollmentApi = {
  getEnrollments: async (filters?: FilterOptions): Promise<PaginatedResponse<Enrollment>> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    return apiRequest(`/enrollments?${params.toString()}`);
  },

  createEnrollment: async (studentId: string, courseId: string): Promise<ApiResponse<Enrollment>> => {
    return apiRequest('/enrollments', {
      method: 'POST',
      body: JSON.stringify({ studentId, courseId }),
    });
  },

  updateEnrollmentProgress: async (id: string, progress: number): Promise<ApiResponse<Enrollment>> => {
    return apiRequest(`/enrollments/${id}/progress`, {
      method: 'PATCH',
      body: JSON.stringify({ progress }),
    });
  },
};

// Content Moderation API
export const contentApi = {
  getPendingContent: async (): Promise<PaginatedResponse<Content>> => {
    return apiRequest('/content/pending');
  },

  approveContent: async (id: string): Promise<ApiResponse<Content>> => {
    return apiRequest(`/content/${id}/approve`, { method: 'PATCH' });
  },

  rejectContent: async (id: string, reason?: string): Promise<ApiResponse<Content>> => {
    return apiRequest(`/content/${id}/reject`, {
      method: 'PATCH',
      body: JSON.stringify({ reason }),
    });
  },

  flagContent: async (id: string, reason: string): Promise<ApiResponse<Content>> => {
    return apiRequest(`/content/${id}/flag`, {
      method: 'PATCH',
      body: JSON.stringify({ reason }),
    });
  },
};

// Notification API
export const notificationApi = {
  getNotifications: async (): Promise<PaginatedResponse<Notification>> => {
    return apiRequest('/notifications');
  },

  createNotification: async (notificationData: Omit<Notification, 'id' | 'createdAt' | 'createdBy'>): Promise<ApiResponse<Notification>> => {
    return apiRequest('/notifications', {
      method: 'POST',
      body: JSON.stringify(notificationData),
    });
  },

  sendNotification: async (id: string): Promise<ApiResponse<Notification>> => {
    return apiRequest(`/notifications/${id}/send`, { method: 'POST' });
  },
};

// Analytics API
export const analyticsApi = {
  getDashboardData: async (): Promise<ApiResponse<Analytics>> => {
    return apiRequest('/analytics/dashboard');
  },

  getUserAnalytics: async (period: string = '30d'): Promise<ApiResponse<any>> => {
    return apiRequest(`/analytics/users?period=${period}`);
  },

  getCourseAnalytics: async (period: string = '30d'): Promise<ApiResponse<any>> => {
    return apiRequest(`/analytics/courses?period=${period}`);
  },

  getRevenueAnalytics: async (period: string = '30d'): Promise<ApiResponse<any>> => {
    return apiRequest(`/analytics/revenue?period=${period}`);
  },
};

// Audit Log API
export const auditApi = {
  getAuditLogs: async (filters?: FilterOptions): Promise<PaginatedResponse<AuditLog>> => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }
    return apiRequest(`/audit-logs?${params.toString()}`);
  },
};