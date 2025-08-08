import { Request, Response, NextFunction } from 'express';
import { storage } from './storage';
import crypto from 'crypto';

interface TelegramWebAppInitData {
  user?: {
    id: number;
    first_name: string;
    last_name?: string;
    username?: string;
  };
  auth_date: number;
  hash: string;
}

export interface AuthenticatedRequest extends Request {
  user?: any;
}

// Middleware to authenticate Telegram WebApp users
export const authenticateWebApp = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // For development, allow requests without auth
    if (process.env.NODE_ENV === 'development') {
      // Use mock user for testing
      req.user = {
        id: "user123",
        telegramId: "123456789",
        username: "@testuser",
        coinBalance: 1250,
        hasCompletedFirstPurchase: true,
        referralCode: "USER123",
        isAdmin: true,
      };
      return next();
    }
    return res.status(401).json({ message: 'Authorization header required' });
  }

  const initData = authHeader.substring(7); // Remove 'Bearer '
  
  try {
    const user = await validateTelegramWebApp(initData);
    if (!user) {
      return res.status(401).json({ message: 'Invalid Telegram WebApp data' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(401).json({ message: 'Authentication failed' });
  }
};

// Validate Telegram WebApp init data
export const validateTelegramWebApp = async (initData: string): Promise<any | null> => {
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    console.warn('TELEGRAM_BOT_TOKEN not set, skipping validation');
    return null;
  }

  try {
    const urlParams = new URLSearchParams(initData);
    const hash = urlParams.get('hash');
    urlParams.delete('hash');

    // Create data-check-string
    const dataCheckString = Array.from(urlParams.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join('\n');

    // Create secret key
    const secretKey = crypto.createHmac('sha256', 'WebAppData').update(process.env.TELEGRAM_BOT_TOKEN).digest();
    
    // Calculate hash
    const calculatedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

    if (calculatedHash !== hash) {
      throw new Error('Invalid hash');
    }

    // Parse user data
    const userData = urlParams.get('user');
    if (!userData) {
      throw new Error('No user data');
    }

    const user = JSON.parse(userData);
    
    // Get or create user in storage
    let dbUser = await storage.getUserByTelegramId(user.id.toString());
    
    if (!dbUser) {
      // Create new user
      const username = user.username ? `@${user.username}` : user.first_name || 'Unknown';
      dbUser = await storage.createUser({
        telegramId: user.id.toString(),
        username,
      });
    }

    return dbUser;
  } catch (error) {
    console.error('Telegram WebApp validation error:', error);
    return null;
  }
};

// Middleware to check admin privileges
export const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ message: 'Admin privileges required' });
  }
  next();
};

// Route to get current user info
export const getCurrentUser = (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  res.json(req.user);
};