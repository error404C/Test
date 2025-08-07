import { useQuery, useMutation } from "@tanstack/react-query";
import { Clock, Users, Heart, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { api } from "@/lib/api";

interface EarnCoinsProps {
  user: any;
}

export function EarnCoins({ user }: EarnCoinsProps) {
  const { toast } = useToast();

  const { data: tasks, isLoading } = useQuery({
    queryKey: ["/api/tasks"],
  });

  const { data: userActivities } = useQuery({
    queryKey: ["/api/users", user.id, "activities"],
    enabled: !!user.id,
  });

  const completeTaskMutation = useMutation({
    mutationFn: ({ taskId }: { taskId: string }) =>
      api.completeTask(taskId, { userId: user.id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", user.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", user.id, "activities"] });
      toast({
        title: "Task Completed!",
        description: "Coins have been added to your balance.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to complete task",
        variant: "destructive",
      });
    },
  });

  const todayActivities = userActivities?.filter((activity: any) => {
    const today = new Date();
    const activityDate = new Date(activity.createdAt);
    return activityDate.toDateString() === today.toDateString() && activity.coinChange > 0;
  }) || [];

  const coinsEarnedToday = todayActivities.reduce((sum: number, activity: any) => sum + activity.coinChange, 0);
  const tasksCompletedToday = todayActivities.length;

  const handleCompleteTask = (taskId: string) => {
    completeTaskMutation.mutate({ taskId });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4" data-testid="earn-coins-title">Earn Coins by Completing Tasks</h2>
        <p className="text-gray-300">Follow accounts and like videos to earn coins. Use coins to boost your own profile!</p>
      </div>

      {/* Task Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-1" data-testid="available-tasks-count">
              {tasks?.filter((task: any) => task.isActive).length || 0}
            </div>
            <div className="text-sm text-gray-400">Available Tasks</div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-secondary mb-1" data-testid="completed-today-count">
              {tasksCompletedToday}
            </div>
            <div className="text-sm text-gray-400">Completed Today</div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1" data-testid="coins-today-count">
              {coinsEarnedToday}
            </div>
            <div className="text-sm text-gray-400">Coins Today</div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-accent mb-1">∞</div>
            <div className="text-sm text-gray-400">Daily Limit</div>
          </CardContent>
        </Card>
      </div>

      {/* Available Tasks */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold mb-4">Available Tasks</h3>
        
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-surface border-surface-light">
                <CardContent className="p-6">
                  <div className="animate-pulse flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-600 rounded-full"></div>
                      <div>
                        <div className="h-4 bg-gray-600 rounded w-32 mb-2"></div>
                        <div className="h-3 bg-gray-600 rounded w-24"></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="h-6 bg-gray-600 rounded w-20 mb-2"></div>
                      <div className="h-8 bg-gray-600 rounded w-16"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : tasks && tasks.length > 0 ? (
          tasks
            .filter((task: any) => task.isActive)
            .map((task: any) => (
              <Card key={task.id} className="bg-surface border-surface-light" data-testid={`task-card-${task.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        task.type === "follow" 
                          ? "bg-gradient-to-r from-secondary to-accent" 
                          : "bg-gradient-to-r from-primary to-accent"
                      }`}>
                        {task.type === "follow" ? (
                          <Users className="text-white w-6 h-6" />
                        ) : (
                          <Heart className="text-white w-6 h-6" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold" data-testid={`task-target-${task.id}`}>{task.target}</h4>
                        <p className="text-gray-400 text-sm">
                          {task.type === "follow" ? "Follow this account" : "Like this video"}
                        </p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span>
                            <TrendingUp className="inline mr-1 w-3 h-3" />
                            {task.type === "follow" ? "2.5K followers" : "15.2K likes"}
                          </span>
                          <span>
                            <Clock className="inline mr-1 w-3 h-3" />
                            2 min ago
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-yellow-400 mb-2" data-testid={`task-reward-${task.id}`}>
                        {task.reward} coins
                      </div>
                      <Button
                        onClick={() => handleCompleteTask(task.id)}
                        disabled={completeTaskMutation.isPending}
                        className={`font-bold py-2 px-6 rounded-full transition-colors ${
                          task.type === "follow"
                            ? "bg-secondary hover:bg-secondary/80"
                            : "bg-primary hover:bg-primary/80"
                        }`}
                        data-testid={`task-button-${task.id}`}
                      >
                        {completeTaskMutation.isPending ? "Processing..." : 
                         task.type === "follow" ? "Follow" : "Like"}
                      </Button>
                      <div className="text-xs text-gray-400 mt-2" data-testid={`task-progress-${task.id}`}>
                        {task.currentCompletions}/{task.completionsRequired} completed
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
        ) : (
          <Card className="bg-surface border-surface-light">
            <CardContent className="p-6 text-center text-gray-400">
              <p>No tasks available at the moment. Check back later!</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Task Completion Progress */}
      <Card className="mt-8 bg-surface border-surface-light">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold mb-4">Daily Progress</h3>
          <div className="w-full bg-surface-light rounded-full h-3 mb-3">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((tasksCompletedToday / 10) * 100, 100)}%` }}
              data-testid="daily-progress-bar"
            ></div>
          </div>
          <div className="flex justify-between text-sm text-gray-400">
            <span data-testid="daily-progress-text">
              {tasksCompletedToday} tasks completed today
            </span>
            <span data-testid="daily-earnings-text">
              {coinsEarnedToday} coins earned today
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
