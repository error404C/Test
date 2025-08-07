import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Users, Heart, Share } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";

interface DashboardProps {
  user: any;
}

export function Dashboard({ user }: DashboardProps) {
  const { data: stats } = useQuery({
    queryKey: ["/api/users", user.id, "stats"],
    enabled: !!user.id,
  });

  const { data: activities } = useQuery({
    queryKey: ["/api/users", user.id, "activities"],
    enabled: !!user.id,
  });

  const { data: adminSettings } = useQuery({
    queryKey: ["/api/admin/settings"],
  });

  const statsCards = [
    {
      icon: TrendingUp,
      title: "Coins Earned",
      value: stats?.totalEarned || 0,
      label: "Total",
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
    {
      icon: Users,
      title: "Followers",
      value: stats?.followersGained || 0,
      label: "Gained",
      color: "text-secondary",
      bgColor: "bg-secondary/20",
    },
    {
      icon: Heart,
      title: "Likes",
      value: stats?.likesReceived || 0,
      label: "Received",
      color: "text-accent",
      bgColor: "bg-accent/20",
    },
    {
      icon: Share,
      title: "Referrals",
      value: stats?.referralsCount || 0,
      label: "Success",
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/20",
    },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <section className="bg-gradient-to-r from-primary/20 to-accent/20 border-b border-surface-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4" data-testid="welcome-title">Welcome to TikTok Booster! 🚀</h2>
            <p className="text-gray-300 text-lg mb-6">Grow your TikTok presence with real followers and likes</p>
            
            <div className="inline-flex items-center bg-surface/80 backdrop-blur rounded-full px-6 py-3 border border-surface-light">
              <svg className="w-5 h-5 text-yellow-400 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-lg" data-testid="signup-bonus">
                Sign-up Bonus: <strong className="text-yellow-400">{adminSettings?.signupBonus || 500} Coins</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-surface border-surface-light">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                      <Icon className={`${stat.color} text-xl w-6 h-6`} />
                    </div>
                    <span className="text-sm text-gray-400">{stat.label}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2" data-testid={`stat-${stat.title.toLowerCase().replace(' ', '-')}`}>
                    {stat.value.toLocaleString()}
                  </h3>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h3 className="text-2xl font-bold mb-6">Recent Activity</h3>
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-0">
            {activities && activities.length > 0 ? (
              activities.map((activity: any, index: number) => (
                <div key={activity.id} className={`flex items-center justify-between p-6 ${
                  index < activities.length - 1 ? "border-b border-surface-light" : ""
                }`} data-testid={`activity-${index}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.coinChange > 0 ? "bg-primary/20" : "bg-accent/20"
                    }`}>
                      {activity.coinChange > 0 ? (
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className="font-medium" data-testid={`activity-description-${index}`}>{activity.description}</p>
                      <p className="text-sm text-gray-400" data-testid={`activity-time-${index}`}>
                        {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  <span className={`font-bold ${
                    activity.coinChange > 0 ? "text-yellow-400" : "text-red-400"
                  }`} data-testid={`activity-amount-${index}`}>
                    {activity.coinChange > 0 ? "+" : ""}{activity.coinChange}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-gray-400">
                <p>No recent activity</p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
