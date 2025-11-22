export interface Advertise {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  targetUrl: string;
  position: 'banner' | 'sidebar' | 'popup' | 'inline';
  type: 'image' | 'video' | 'carousel';
  priority: number;
  status: 'active' | 'inactive' | 'scheduled';
  impressions: number;
  clicks: number;
  budget?: number;
  spent?: number;
  startDate: string;
  endDate?: string;
  targetAudience?: {
    ageRange?: [number, number];
    location?: string[];
    interests?: string[];
  };
  createdAt: string;
  updatedAt: string;
}
