import { type User, type InsertUser, type Task, type InsertTask, type Purchase, type InsertPurchase, type Referral, type AdminSettings, type InsertAdminSettings, type Activity, type TaskCompletion } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByTelegramId(telegramId: string): Promise<User | undefined>;
  getUserByReferralCode(referralCode: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Task operations
  getTasks(activeOnly?: boolean): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, updates: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;

  // Task completion operations
  getTaskCompletions(taskId: string): Promise<TaskCompletion[]>;
  createTaskCompletion(taskId: string, userId: string): Promise<TaskCompletion>;
  hasUserCompletedTask(taskId: string, userId: string): Promise<boolean>;

  // Purchase operations
  getPurchases(userId?: string): Promise<Purchase[]>;
  createPurchase(purchase: InsertPurchase): Promise<Purchase>;
  updatePurchase(id: string, updates: Partial<Purchase>): Promise<Purchase | undefined>;

  // Referral operations
  getReferrals(referrerId: string): Promise<Referral[]>;
  createReferral(referrerId: string, referredId: string, bonusEarned: number): Promise<Referral>;

  // Admin settings
  getAdminSettings(): Promise<AdminSettings>;
  updateAdminSettings(settings: InsertAdminSettings): Promise<AdminSettings>;

  // Activity operations
  getActivities(userId: string, limit?: number): Promise<Activity[]>;
  createActivity(userId: string, type: string, description: string, coinChange: number): Promise<Activity>;

  // Stats
  getUserStats(userId: string): Promise<{
    totalEarned: number;
    followersGained: number;
    likesReceived: number;
    referralsCount: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private tasks: Map<string, Task> = new Map();
  private taskCompletions: Map<string, TaskCompletion> = new Map();
  private purchases: Map<string, Purchase> = new Map();
  private referrals: Map<string, Referral> = new Map();
  private activities: Map<string, Activity> = new Map();
  private adminSettings: AdminSettings;

  constructor() {
    // Initialize default admin settings
    this.adminSettings = {
      id: "default",
      signupBonus: 500,
      referralBonus: 100,
      followReward: 50,
      likeReward: 30,
      updatedAt: new Date(),
    };
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByTelegramId(telegramId: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.telegramId === telegramId);
  }

  async getUserByReferralCode(referralCode: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.referralCode === referralCode);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      joinedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getTasks(activeOnly = true): Promise<Task[]> {
    const allTasks = Array.from(this.tasks.values());
    return activeOnly ? allTasks.filter(task => task.isActive) : allTasks;
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      ...insertTask,
      id,
      currentCompletions: 0,
      isActive: true,
      createdAt: new Date(),
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updatedTask = { ...task, ...updates };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  async getTaskCompletions(taskId: string): Promise<TaskCompletion[]> {
    return Array.from(this.taskCompletions.values()).filter(completion => completion.taskId === taskId);
  }

  async createTaskCompletion(taskId: string, userId: string): Promise<TaskCompletion> {
    const id = randomUUID();
    const completion: TaskCompletion = {
      id,
      taskId,
      userId,
      completedAt: new Date(),
    };
    this.taskCompletions.set(id, completion);
    return completion;
  }

  async hasUserCompletedTask(taskId: string, userId: string): Promise<boolean> {
    return Array.from(this.taskCompletions.values()).some(
      completion => completion.taskId === taskId && completion.userId === userId
    );
  }

  async getPurchases(userId?: string): Promise<Purchase[]> {
    const allPurchases = Array.from(this.purchases.values());
    return userId ? allPurchases.filter(purchase => purchase.userId === userId) : allPurchases;
  }

  async createPurchase(insertPurchase: InsertPurchase): Promise<Purchase> {
    const id = randomUUID();
    const purchase: Purchase = {
      ...insertPurchase,
      id,
      status: "processing",
      currentProgress: 0,
      createdAt: new Date(),
    };
    this.purchases.set(id, purchase);
    return purchase;
  }

  async updatePurchase(id: string, updates: Partial<Purchase>): Promise<Purchase | undefined> {
    const purchase = this.purchases.get(id);
    if (!purchase) return undefined;
    
    const updatedPurchase = { ...purchase, ...updates };
    this.purchases.set(id, updatedPurchase);
    return updatedPurchase;
  }

  async getReferrals(referrerId: string): Promise<Referral[]> {
    return Array.from(this.referrals.values()).filter(referral => referral.referrerId === referrerId);
  }

  async createReferral(referrerId: string, referredId: string, bonusEarned: number): Promise<Referral> {
    const id = randomUUID();
    const referral: Referral = {
      id,
      referrerId,
      referredId,
      bonusEarned,
      createdAt: new Date(),
    };
    this.referrals.set(id, referral);
    return referral;
  }

  async getAdminSettings(): Promise<AdminSettings> {
    return this.adminSettings;
  }

  async updateAdminSettings(settings: InsertAdminSettings): Promise<AdminSettings> {
    this.adminSettings = {
      ...this.adminSettings,
      ...settings,
      updatedAt: new Date(),
    };
    return this.adminSettings;
  }

  async getActivities(userId: string, limit = 10): Promise<Activity[]> {
    return Array.from(this.activities.values())
      .filter(activity => activity.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async createActivity(userId: string, type: string, description: string, coinChange: number): Promise<Activity> {
    const id = randomUUID();
    const activity: Activity = {
      id,
      userId,
      type,
      description,
      coinChange,
      createdAt: new Date(),
    };
    this.activities.set(id, activity);
    return activity;
  }

  async getUserStats(userId: string): Promise<{
    totalEarned: number;
    followersGained: number;
    likesReceived: number;
    referralsCount: number;
  }> {
    const userActivities = await this.getActivities(userId, 1000);
    const userPurchases = await this.getPurchases(userId);
    const userReferrals = await this.getReferrals(userId);

    const totalEarned = userActivities
      .filter(activity => activity.coinChange > 0)
      .reduce((sum, activity) => sum + activity.coinChange, 0);

    const followersGained = userPurchases
      .filter(purchase => purchase.type === "followers" && purchase.status === "completed")
      .reduce((sum, purchase) => sum + purchase.quantity, 0);

    const likesReceived = userPurchases
      .filter(purchase => purchase.type === "likes" && purchase.status === "completed")
      .reduce((sum, purchase) => sum + purchase.quantity, 0);

    const referralsCount = userReferrals.length;

    return {
      totalEarned,
      followersGained,
      likesReceived,
      referralsCount,
    };
  }
}

export const storage = new MemStorage();
