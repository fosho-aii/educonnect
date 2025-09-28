import React from 'react';
import Link from 'next/link';
import { MapPin, Users, Star, Calendar, ExternalLink } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { School } from '@/types/school';

interface SchoolCardProps {
  school: School;
}

const SchoolCard: React.FC<SchoolCardProps> = ({ school }) => {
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
    <Card hover className="h-full flex flex-col">
      <div className="flex-1">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {school.name}
          </h3>
          {school.rating && (
            <div className="flex items-center space-x-1 ml-2">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">
                {school.rating.toFixed(1)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSchoolTypeColor(school.school_type)}`}>
            {school.school_type.charAt(0).toUpperCase() + school.school_type.slice(1)}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSchoolLevelColor(school.school_level)}`}>
            {school.school_level === 'k12' ? 'K-12' : school.school_level.charAt(0).toUpperCase() + school.school_level.slice(1)}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {school.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <MapPin className="h-4 w-4" />
            <span>{school.address.city}, {school.address.state}</span>
          </div>
          
          {school.student_count && (
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Users className="h-4 w-4" />
              <span>{school.student_count.toLocaleString()} students</span>
            </div>
          )}
          
          {school.established_year && (
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <span>Established {school.established_year}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <Link href={`/schools/${school.id}`}>
          <Button variant="primary" size="sm">
            View Details
          </Button>
        </Link>
        
        {school.contact_info.website && (
          <a
            href={school.contact_info.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </Card>
  );
};

export default SchoolCard;
