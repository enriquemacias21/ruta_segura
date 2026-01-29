import { neon } from '@neondatabase/serverless';

export const sql = neon(process.env.DATABASE_URL!);

export default sql;

// Helper types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'STUDENT' | 'PROFESSOR' | 'AMBASSADOR' | 'ADMIN';
  faculty: string | null;
  avatar_url: string | null;
  created_at: Date;
}

export interface Report {
  id: string;
  user_id: string;
  latitude: number;
  longitude: number;
  type: 'DANGER' | 'WARNING' | 'SAFE' | 'INCIDENT';
  severity: number;
  description: string;
  emotional_state: 'VERY_BAD' | 'BAD' | 'NEUTRAL' | 'GOOD' | 'VERY_GOOD';
  is_anonymous: boolean;
  verified: boolean;
  created_at: Date;
}

export interface EmotionalLog {
  id: string;
  user_id: string;
  emotion: 'VERY_BAD' | 'BAD' | 'NEUTRAL' | 'GOOD' | 'VERY_GOOD';
  stress_level: number;
  notes: string | null;
  latitude: number | null;
  longitude: number | null;
  created_at: Date;
}

export interface Route {
  id: string;
  name: string;
  description: string | null;
  waypoints: any;
  safety_score: number;
  created_by: string;
  is_public: boolean;
  created_at: Date;
}

export interface Initiative {
  id: string;
  title: string;
  description: string;
  category: 'MENTAL_HEALTH' | 'SECURITY' | 'DIGITAL_LITERACY' | 'COMMUNITY';
  status: 'PROPOSED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  location: string | null;
  latitude: number | null;
  longitude: number | null;
  created_by: string;
  created_at: Date;
}

export interface SafeZone {
  id: string;
  name: string;
  description: string | null;
  latitude: number;
  longitude: number;
  radius: number;
  zone_type: 'POLICE' | 'HOSPITAL' | 'UNIVERSITY' | 'SAFE_POINT' | 'EMERGENCY';
  contact_info: string | null;
  is_active: boolean;
}

export interface DigitalResource {
  id: string;
  title: string;
  description: string;
  content_url: string | null;
  category: string;
  created_by: string;
  created_at: Date;
}
