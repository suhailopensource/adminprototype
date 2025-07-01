import React, { useEffect, useState } from 'react';
import { 
  Users, 
  BookOpen, 
  UserCheck, 
  TrendingUp, 
  DollarSign,
  ArrowUp,
  ArrowDown,
  Activity
} from 'lucide-react';
import { Analytics } from '../../types';
import { analyticsApi } from '../../services/api';
import { LoadingSpinner } from '../ui/LoadingSpinner';

const mockAnalytics: Analytics = {
  totalUsers: 12456,
  totalCourses: 342,
  totalEnrollments: 8921,
  revenue: 156780,
  userGrowth: 12.5,
  courseCompletion: 68.3,
  monthlyRevenue: [
    { month: 'Jan', amount: 12000 },
    { month: 'Feb', amount: 15000 },
    { month: 'Mar', amount: 18000 },
    { month: 'Apr', amount: 14000 },
    { month: 'May', amount: 22000 },
    { month: 'Jun', amount: 25000 },
  ],
  usersByRole: [
    { role: 'Students', count: 10200 },
    { role: 'Teachers', count: 1200 },
    { role: 'Admins', count: 56 },
  ],
  popularCourses: [
    { course: 'JavaScript Fundamentals', enrollments: 1250 },
    { course: 'React Masterclass', enrollments: 980 },
    { course: 'Python for Beginners', enrollments: 750 },
  ],
};

export const DashboardOverview: React.FC = () => {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        // In a real app, this would fetch from the API
        // const response = await analyticsApi.getDashboardData();
        // setAnalytics(response.data);
        
        // For demo purposes, use mock data
        setTimeout(() => {
          setAnalytics(mockAnalytics);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
        setAnalytics(mockAnalytics);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading || !analytics) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    change: number;
    icon: React.ElementType;
    color: string;
  }> = ({ title, value, change, icon: Icon, color }) => (
    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 hover:bg-white/15 transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/70 text-sm font-medium">{title}</p>
          <p className="text-white text-2xl font-bold mt-1">{value}</p>
          <div className="flex items-center mt-2">
            {change >= 0 ? (
              <ArrowUp className="w-4 h-4 text-green-400" />
            ) : (
              <ArrowDown className="w-4 h-4 text-red-400" />
            )}
            <span className={`text-sm font-medium ml-1 ${
              change >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {Math.abs(change)}%
            </span>
          </div>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-white/70">Monitor your learning platform's performance and key metrics.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={analytics.totalUsers.toLocaleString()}
          change={analytics.userGrowth}
          icon={Users}
          color="bg-gradient-to-r from-blue-500 to-blue-600"
        />
        <StatCard
          title="Total Courses"
          value={analytics.totalCourses}
          change={8.2}
          icon={BookOpen}
          color="bg-gradient-to-r from-purple-500 to-purple-600"
        />
        <StatCard
          title="Enrollments"
          value={analytics.totalEnrollments.toLocaleString()}
          change={15.3}
          icon={UserCheck}
          color="bg-gradient-to-r from-emerald-500 to-emerald-600"
        />
        <StatCard
          title="Revenue"
          value={`$${analytics.revenue.toLocaleString()}`}
          change={22.8}
          icon={DollarSign}
          color="bg-gradient-to-r from-amber-500 to-amber-600"
        />
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Chart */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
          <h3 className="text-white text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Monthly Revenue
          </h3>
          <div className="space-y-3">
            {analytics.monthlyRevenue.map((month, index) => (
              <div key={month.month} className="flex items-center justify-between">
                <span className="text-white/70">{month.month}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(month.amount / 25000) * 100}%` }}
                    />
                  </div>
                  <span className="text-white font-medium min-w-[80px] text-right">
                    ${month.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Users by Role */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
          <h3 className="text-white text-lg font-semibold mb-4 flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Users by Role
          </h3>
          <div className="space-y-4">
            {analytics.usersByRole.map((role, index) => {
              const colors = ['from-blue-500 to-blue-600', 'from-purple-500 to-purple-600', 'from-emerald-500 to-emerald-600'];
              return (
                <div key={role.role} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors[index]}`} />
                    <span className="text-white/70">{role.role}</span>
                  </div>
                  <span className="text-white font-medium">{role.count.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Popular Courses */}
      <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
        <h3 className="text-white text-lg font-semibold mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2" />
          Popular Courses
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left text-white/70 font-medium py-3">Course Name</th>
                <th className="text-right text-white/70 font-medium py-3">Enrollments</th>
                <th className="text-right text-white/70 font-medium py-3">Growth</th>
              </tr>
            </thead>
            <tbody>
              {analytics.popularCourses.map((course, index) => (
                <tr key={course.course} className="border-b border-white/10 last:border-b-0">
                  <td className="py-4 text-white">{course.course}</td>
                  <td className="py-4 text-white text-right font-medium">
                    {course.enrollments.toLocaleString()}
                  </td>
                  <td className="py-4 text-right">
                    <span className="inline-flex items-center text-green-400">
                      <ArrowUp className="w-4 h-4 mr-1" />
                      {(Math.random() * 20 + 5).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};