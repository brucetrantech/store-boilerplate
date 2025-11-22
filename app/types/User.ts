export interface User {
  id: string;
  email: string;
  name: string;
  username: string;
  role: 'user' | 'admin' | 'moderator';
  avatar?: string;
  bio?: string;
  status: 'active' | 'inactive' | 'suspended';
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}
