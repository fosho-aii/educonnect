export interface Address {
  street: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  website?: string;
}

export interface School {
  id: string;
  name: string;
  description: string;
  school_type: 'public' | 'private' | 'charter' | 'international';
  school_level: 'elementary' | 'middle' | 'high' | 'k12';
  address: Address;
  contact_info: ContactInfo;
  student_count?: number;
  established_year?: number;
  rating?: number;
  created_at: string;
  updated_at: string;
  is_active: boolean;
}

export interface SchoolSearchParams {
  query?: string;
  school_type?: string;
  school_level?: string;
  city?: string;
  state?: string;
  min_rating?: number;
  page?: number;
  per_page?: number;
}

export interface SchoolListResponse {
  schools: School[];
  total: number;
  page: number;
  per_page: number;
}

export interface CreateSchoolData {
  name: string;
  description: string;
  school_type: 'public' | 'private' | 'charter' | 'international';
  school_level: 'elementary' | 'middle' | 'high' | 'k12';
  address: Address;
  contact_info: ContactInfo;
  student_count?: number;
  established_year?: number;
  rating?: number;
}
