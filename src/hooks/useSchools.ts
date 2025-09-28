'use client';

import { useState, useEffect } from 'react';
import { schoolsService } from '@/services/schools';
import { School, SchoolSearchParams, SchoolListResponse } from '@/types/school';

export const useSchools = (initialParams?: SchoolSearchParams) => {
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    per_page: 10,
  });

  const searchSchools = async (params: SchoolSearchParams = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response: SchoolListResponse = await schoolsService.searchSchools(params);
      setSchools(response.schools);
      setPagination({
        total: response.total,
        page: response.page,
        per_page: response.per_page,
      });
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch schools');
    } finally {
      setLoading(false);
    }
  };

  const getAllSchools = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await schoolsService.getAllSchools();
      setSchools(response);
      setPagination({
        total: response.length,
        page: 1,
        per_page: response.length,
      });
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch schools');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialParams) {
      searchSchools(initialParams);
    } else {
      getAllSchools();
    }
  }, []);

  return {
    schools,
    loading,
    error,
    pagination,
    searchSchools,
    getAllSchools,
    refetch: () => searchSchools(initialParams),
  };
};

export const useSchool = (id: string) => {
  const [school, setSchool] = useState<School | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSchool = async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      setError(null);
      const response = await schoolsService.getSchoolById(id);
      setSchool(response);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch school');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchool();
  }, [id]);

  return {
    school,
    loading,
    error,
    refetch: fetchSchool,
  };
};
