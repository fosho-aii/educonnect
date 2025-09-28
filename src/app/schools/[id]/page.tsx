'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Calendar, 
  Star, 
  Phone, 
  Mail, 
  ExternalLink,
  Building,
  GraduationCap
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useSchool } from '@/hooks/useSchools';

const SchoolDetailPage: React.FC = () => {
  const params = useParams();
  const schoolId = params.id as string;
  const { school, loading, error } = useSchool(schoolId);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-32 mb-6"></div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-4 bg-gray-200 rounded w-4/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !school) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/schools">
            <Button variant="ghost" className="flex items-center space-x-2 mb-6">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Schools</span>
            </Button>
          </Link>
          <Card>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">School Not Found</h2>
              <p className="text-gray-600 mb-6">
                {error || 'The school you are looking for does not exist or has been removed.'}
              </p>
              <Link href="/schools">
                <Button variant="primary">Browse All Schools</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const getSchoolTypeColor = (type: string) => {
    switch (type) {
      case 'public':
        return 'bg-green-100 text-green-800';
      case 'private':
        return 'bg-blue-100 text-blue-800';
      case 'charter':
        return 'bg-purple-100 text-purple-800';
      case 'international':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSchoolLevelColor = (level: string) => {
    switch (level) {
      case 'elementary':
        return 'bg-yellow-100 text-yellow-800';
      case 'middle':
        return 'bg-indigo-100 text-indigo-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'k12':
        return 'bg-pink-100 text-pink-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href="/schools">
          <Button variant="ghost" className="flex items-center space-x-2 mb-6">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Schools</span>
          </Button>
        </Link>

        {/* School Header */}
        <Card className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSchoolTypeColor(school.school_type)}`}>
                  {school.school_type.charAt(0).toUpperCase() + school.school_type.slice(1)}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSchoolLevelColor(school.school_level)}`}>
                  {school.school_level === 'k12' ? 'K-12' : school.school_level.charAt(0).toUpperCase() + school.school_level.slice(1)}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {school.name}
              </h1>
              
              <div className="flex items-center space-x-4 text-gray-600 mb-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>
                    {school.address.street}, {school.address.city}, {school.address.state} {school.address.zip_code}
                  </span>
                </div>
              </div>

              {school.rating && (
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(school.rating!)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-semibold text-gray-900">
                    {school.rating.toFixed(1)}
                  </span>
                  <span className="text-gray-500">rating</span>
                </div>
              )}
            </div>

            <div className="mt-6 lg:mt-0 lg:ml-8">
              <div className="flex flex-col space-y-3">
                {school.contact_info.website && (
                  <a
                    href={school.contact_info.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" className="flex items-center space-x-2 w-full">
                      <ExternalLink className="h-4 w-4" />
                      <span>Visit Website</span>
                    </Button>
                  </a>
                )}
                <Button variant="outline" className="flex items-center space-x-2 w-full">
                  <Mail className="h-4 w-4" />
                  <span>Contact School</span>
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This School</h2>
              <p className="text-gray-700 leading-relaxed">
                {school.description}
              </p>
            </Card>

            {/* School Stats */}
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">School Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {school.student_count && (
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Students</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {school.student_count.toLocaleString()}
                      </p>
                    </div>
                  </div>
                )}

                {school.established_year && (
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <Calendar className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Established</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {school.established_year}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Building className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">School Type</p>
                    <p className="text-lg font-semibold text-gray-900 capitalize">
                      {school.school_type}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Education Level</p>
                    <p className="text-lg font-semibold text-gray-900 capitalize">
                      {school.school_level === 'k12' ? 'K-12' : school.school_level}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Contact Information */}
            <Card>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="text-gray-900">
                      {school.address.street}<br />
                      {school.address.city}, {school.address.state} {school.address.zip_code}<br />
                      {school.address.country}
                    </p>
                  </div>
                </div>

                {school.contact_info.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <a
                        href={`tel:${school.contact_info.phone}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {school.contact_info.phone}
                      </a>
                    </div>
                  </div>
                )}

                {school.contact_info.email && (
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <a
                        href={`mailto:${school.contact_info.email}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {school.contact_info.email}
                      </a>
                    </div>
                  </div>
                )}

                {school.contact_info.website && (
                  <div className="flex items-center space-x-3">
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Website</p>
                      <a
                        href={school.contact_info.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        Visit Website
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Star className="h-4 w-4 mr-2" />
                  Save to Favorites
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Compare Schools
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Mail className="h-4 w-4 mr-2" />
                  Request Information
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolDetailPage;
