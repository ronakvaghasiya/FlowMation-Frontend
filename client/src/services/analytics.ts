import { api } from "./api";

export interface AnalyticsResponse {
  totalCampaigns: number;
  totalBudget: number;
}

export interface AnalyticsQuery {
  from?: string;
  to?: string;
  service?: string;
  minBudget?: number;
}

export const getAnalytics = (query?: AnalyticsQuery) => {
  const params = new URLSearchParams();

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) params.append(key, String(value));
    });
  }

  const qs = params.toString();
  return api<AnalyticsResponse>(
    qs ? `/analytics?${qs}` : "/analytics"
  );
};
