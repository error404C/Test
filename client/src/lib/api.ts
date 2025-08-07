import { apiRequest } from "@/lib/queryClient";

export interface UserData {
  telegramId: string;
  username: string;
  referredBy?: string;
}

export interface TaskCompletion {
  userId: string;
}

export interface PurchaseData {
  userId: string;
  type: "followers" | "likes";
  quantity: number;
  cost: number;
  target: string;
}

export interface AdminSettings {
  signupBonus: number;
  referralBonus: number;
  followReward: number;
  likeReward: number;
}

export const api = {
  // User operations
  createUser: (userData: UserData) =>
    apiRequest("POST", "/api/users", userData),
  
  getUser: (telegramId: string) =>
    apiRequest("GET", `/api/users/${telegramId}`),
  
  getUserStats: (userId: string) =>
    apiRequest("GET", `/api/users/${userId}/stats`),
  
  getUserActivities: (userId: string) =>
    apiRequest("GET", `/api/users/${userId}/activities`),

  // Task operations
  getTasks: () =>
    apiRequest("GET", "/api/tasks"),
  
  completeTask: (taskId: string, completion: TaskCompletion) =>
    apiRequest("POST", `/api/tasks/${taskId}/complete`, completion),
  
  createTask: (taskData: any) =>
    apiRequest("POST", "/api/tasks", taskData),
  
  deleteTask: (taskId: string) =>
    apiRequest("DELETE", `/api/tasks/${taskId}`),

  // Purchase operations
  createPurchase: (purchaseData: PurchaseData) =>
    apiRequest("POST", "/api/purchases", purchaseData),
  
  getPurchases: (userId: string) =>
    apiRequest("GET", `/api/purchases/${userId}`),

  // Referral operations
  getReferrals: (userId: string) =>
    apiRequest("GET", `/api/referrals/${userId}`),

  // Admin operations
  getAdminSettings: () =>
    apiRequest("GET", "/api/admin/settings"),
  
  updateAdminSettings: (settings: AdminSettings) =>
    apiRequest("PUT", "/api/admin/settings", settings),
  
  getAdminStats: () =>
    apiRequest("GET", "/api/admin/stats"),
  
  getAdminTasks: () =>
    apiRequest("GET", "/api/admin/tasks"),
};
