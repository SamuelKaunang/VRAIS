import api from '@/lib/axios';

export interface DashboardStats {
  total_certificates: number;
  reputation_score: number;
  badge_distribution: {
    [key: string]: number;
  };
  recent_activity: ActivityItem[];
  this_month: number;
}

export interface ActivityItem {
  id: string;
  action: string;
  method: string;
  status: string;
  created_at: string;
  certificate_id: string;
  details?: Record<string, unknown>;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api.get<{ success: boolean; data: DashboardStats }>('/dashboard/stats');
  return response.data.data;
};

export const getRecentActivity = async (limit = 10): Promise<ActivityItem[]> => {
  const response = await api.get<{ success: boolean; data: { recent_activity: ActivityItem[] } }>(
    `/dashboard/activity?limit=${limit}`
  );
  return response.data.data.recent_activity;
};
