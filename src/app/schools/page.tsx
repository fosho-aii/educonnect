'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SearchBar from '@/components/schools/SearchBar';
import SchoolList from '@/components/schools/SchoolList';
import Button from '@/components/ui/Button';
import { useSchools } from '@/hooks/useSchools';
import { SchoolSearchParams } from '@/types/school';

const SchoolsPage: React.FC = () => {
  const { schools, loading, error, pagination, searchSchools } = useSchools();
  const [currentParams, setCurrentParams] = useState<SchoolSearchParams>({});

  const handleSearch = (params: SchoolSearchParams) => {
    setCurrentParams(params);
    searchSchools(params);
  };

  const handlePageChange = (page: number) => {
    const newParams = { ...currentParams, page };
    setCurrentParams(newParams);
    searchSchools(newParams);
  };

  const totalPages = Math.ceil(pagination.total / pagination.per_page);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Discover Schools
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Find the perfect educational institution for your needs. Use our advanced search 
            and filtering options to narrow down your choices.
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* Results Summary */}
        {!loading && !error && (
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {schools.length} of {pagination.total} schools
              {currentParams.query && (
                <span> for "{currentParams.query}"</span>
              )}
            </p>
          </div>
        )}

        {/* School List */}
        <SchoolList schools={schools} loading={loading} error={error} />

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="flex items-center space-x-2"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </Button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (pagination.page <= 3) {
                  pageNum = i + 1;
                } else if (pagination.page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = pagination.page - 2 + i;
                }

                return (
                  <Button
                    key={pageNum}
                    variant={pageNum === pagination.page ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => handlePageChange(pageNum)}
                    className="w-10 h-10 p-0"
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>

            <Button
              variant="outline"
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page >= totalPages}
              className="flex items-center space-x-2"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolsPage;
