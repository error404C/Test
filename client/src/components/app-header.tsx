import { Coins, User } from "lucide-react";

interface AppHeaderProps {
  coinBalance: number;
}

export function AppHeader({ coinBalance }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-lg border-b border-surface-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white" data-testid="app-title">TikTok Booster</h1>
              <p className="text-xs text-gray-400">Grow Your Social Presence</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-gradient-to-r from-yellow-400 to-yellow-600 px-4 py-2 rounded-full" data-testid="coin-balance-display">
              <Coins className="text-yellow-900 mr-2 w-4 h-4" />
              <span className="font-bold text-yellow-900" data-testid="coin-balance-amount">{coinBalance.toLocaleString()}</span>
            </div>
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
              <User className="text-gray-300 text-sm" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
