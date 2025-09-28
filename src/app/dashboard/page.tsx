'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  User, 
  School, 
  Users, 
  Star, 
  Calendar, 
  Settings,
  BookOpen,
  TrendingUp,
  Bell
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useAuth } from '@/hooks/useAuth';
import { useSchools } from '@/hooks/useSchools';

const DashboardPage: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { schools } = useSchools();
  const router = useRouter();

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="h-6 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const getDashboardContent = () => {
    switch (user.role) {
      case 'admin':
        return {
          title: 'Admin Dashboard',
          subtitle: 'Manage schools and platform settings',
          stats: [
            { label: 'Total Schools', value: schools.length, icon: School, color: 'bg-blue-500' },
            { label: 'Active Users', value: '1,234', icon: Users, color: 'bg-green-500' },
            { label: 'This Month', value: '+12%', icon: TrendingUp, color: 'bg-purple-500' },
          ],
          quickActions: [
            { label: 'Add New School', href: '/admin/schools/new', icon: School },
            { label: 'Manage Users', href: '/admin/users', icon: Users },
            { label: 'Platform Settings', href: '/admin/settings', icon: Settings },
          ]
        };
      case 'parent':
        return {
          title: 'Parent Dashboard',
          subtitle: 'Track your child\'s educational journey',
          stats: [
            { label: 'Saved Schools', value: '5', icon: Star, color: 'bg-yellow-500' },
            { label: 'Applications', value: '3', icon: BookOpen, color: 'bg-blue-500' },
            { label: 'Notifications', value: '2', icon: Bell, color: 'bg-red-500' },
          ],
          quickActions: [
            { label: 'Browse Schools', href: '/schools', icon: School },
            { label: 'Saved Schools', href: '/dashboard/saved', icon: Star },
            { label: 'Applications', href: '/dashboard/applications', icon: BookOpen },
          ]
        };
      case 'student':
        return {
          title: 'Student Dashboard',
          subtitle: 'Explore educational opportunities',
          stats: [
            { label: 'Schools Viewed', value: '12', icon: School, color: 'bg-blue-500' },
            { label: 'Favorites', value: '4', icon: Star, color: 'bg-yellow-500' },
            { label: 'Profile Views', value: '28', icon: User, color: 'bg-green-500' },
          ],
          quickActions: [
            { label: 'Find Schools', href: '/schools', icon: School },
            { label: 'My Profile', href: '/dashboard/profile', icon: User },
            { label: 'My Applications', href: '/dashboard/applications', icon: BookOpen },
          ]
        };
      default:
        return {
          title: 'Dashboard',
          subtitle: 'Welcome to EduConnect',
          stats: [],
          quickActions: []
        };
    }
  };

  const dashboardContent = getDashboardContent();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {dashboardContent.title}
          </h1>
          <p className="text-gray-600">
            Welcome back, {user.full_name}! {dashboardContent.subtitle}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {dashboardContent.stats.map((stat, index) => (
            <Card key={index}>
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dashboardContent.quickActions.map((action, index) => (
                  <Link key={index} href={action.href}>
                    <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer">
                      <action.icon className="h-8 w-8 text-primary-600 mr-4" />
                      <span className="font-medium text-gray-900">{action.label}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="mt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <School className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Viewed Lincoln High School
                    </p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="bg-yellow-100 p-2 rounded-full">
                    <Star className="h-4 w-4 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Saved Tech Academy International
                    </p>
                    <p className="text-xs text-gray-500">1 day ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="bg-green-100 p-2 rounded-full">
                    <User className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Updated profile information
                    </p>
                    <p className="text-xs text-gray-500">3 days ago</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Profile Card */}
          <div>
            <Card>
              <div className="text-center">
                <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-10 w-10 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {user.full_name}
                </h3>
                <p className="text-sm text-gray-500 mb-2">{user.email}</p>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 capitalize">
                  {user.role}
                </span>
                
                <div className="mt-6 space-y-3">
                  <Button variant="outline" size="sm" className="w-full">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    View Calendar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Notifications */}
            <Card className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Notifications
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                  <Bell className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      New school added
                    </p>
                    <p className="text-xs text-gray-500">
                      Riverside Elementary is now available
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                  <Star className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Application update
                    </p>
                    <p className="text-xs text-gray-500">
                      Your application status changed
                    </p>
                  </div>
                </div>
              </div>
              
              <Button variant="ghost" size="sm" className="w-full mt-4">
                View All Notifications
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
