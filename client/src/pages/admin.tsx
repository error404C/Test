import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { api } from "@/lib/api";
import { Trash2 } from "lucide-react";

interface AdminProps {
  user: any;
}

export function Admin({ user }: AdminProps) {
  const { toast } = useToast();
  const [taskType, setTaskType] = useState("follow");
  const [taskTarget, setTaskTarget] = useState("");
  const [taskReward, setTaskReward] = useState(50);
  const [taskCompletions, setTaskCompletions] = useState(10);

  const { data: adminSettings } = useQuery({
    queryKey: ["/api/admin/settings"],
  });

  const { data: adminStats } = useQuery({
    queryKey: ["/api/admin/stats"],
  });

  const { data: adminTasks } = useQuery({
    queryKey: ["/api/admin/tasks"],
  });

  const updateSettingsMutation = useMutation({
    mutationFn: api.updateAdminSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/settings"] });
      toast({
        title: "Settings Updated",
        description: "Bonus settings have been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update settings",
        variant: "destructive",
      });
    },
  });

  const addTaskMutation = useMutation({
    mutationFn: api.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setTaskTarget("");
      toast({
        title: "Task Added",
        description: "New task has been added successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add task",
        variant: "destructive",
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: api.deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Task Deleted",
        description: "Task has been removed successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    },
  });

  const handleUpdateSettings = () => {
    if (!adminSettings) return;

    updateSettingsMutation.mutate({
      signupBonus: adminSettings.signupBonus,
      referralBonus: adminSettings.referralBonus,
      followReward: adminSettings.followReward,
      likeReward: adminSettings.likeReward,
    });
  };

  const handleAddTask = () => {
    if (!taskTarget.trim()) {
      toast({
        title: "Target Required",
        description: "Please enter a username or video URL",
        variant: "destructive",
      });
      return;
    }

    addTaskMutation.mutate({
      type: taskType,
      target: taskTarget,
      reward: taskReward,
      completionsRequired: taskCompletions,
      createdBy: user.id,
    });
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTaskMutation.mutate(taskId);
  };

  if (!user?.isAdmin) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
            <p className="text-gray-400">You don't have permission to access the admin panel.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2" data-testid="admin-title">Admin Panel</h2>
          <p className="text-gray-400">Manage bonuses, tasks, and monitor system performance</p>
        </div>
        <div className="flex items-center space-x-3 bg-surface rounded-xl px-4 py-2 border border-surface-light">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse-slow"></div>
          <span className="text-sm font-medium">System Online</span>
        </div>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Total Users</h3>
            <div className="text-2xl font-bold" data-testid="admin-total-users">
              {adminStats?.totalUsers || 0}
            </div>
            <div className="text-sm text-green-400 mt-1">Active</div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Active Tasks</h3>
            <div className="text-2xl font-bold" data-testid="admin-active-tasks">
              {adminStats?.activeTasks || 0}
            </div>
            <div className="text-sm text-yellow-400 mt-1">Running</div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Coins Distributed</h3>
            <div className="text-2xl font-bold" data-testid="admin-coins-distributed">
              {adminStats?.coinsDistributed?.toLocaleString() || 0}
            </div>
            <div className="text-sm text-blue-400 mt-1">Total</div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Revenue</h3>
            <div className="text-2xl font-bold" data-testid="admin-revenue">
              ${adminStats?.revenue || 0}
            </div>
            <div className="text-sm text-green-400 mt-1">This week</div>
          </CardContent>
        </Card>
      </div>

      {/* Admin Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bonus Settings */}
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-6">Bonus Settings</h3>
            
            <div className="space-y-6">
              <div>
                <Label className="block text-sm font-medium mb-2">Sign-up Bonus (coins)</Label>
                <Input
                  type="number"
                  value={adminSettings?.signupBonus || 500}
                  onChange={(e) => {
                    // This would update local state in a real implementation
                  }}
                  className="w-full bg-surface-light border-gray-600 text-white"
                  data-testid="signup-bonus-input"
                />
              </div>
              
              <div>
                <Label className="block text-sm font-medium mb-2">Referral Bonus (coins)</Label>
                <Input
                  type="number"
                  value={adminSettings?.referralBonus || 100}
                  onChange={(e) => {
                    // This would update local state in a real implementation
                  }}
                  className="w-full bg-surface-light border-gray-600 text-white"
                  data-testid="referral-bonus-input"
                />
              </div>
              
              <div>
                <Label className="block text-sm font-medium mb-2">Follow Task Reward (coins)</Label>
                <Input
                  type="number"
                  value={adminSettings?.followReward || 50}
                  onChange={(e) => {
                    // This would update local state in a real implementation
                  }}
                  className="w-full bg-surface-light border-gray-600 text-white"
                  data-testid="follow-reward-input"
                />
              </div>
              
              <div>
                <Label className="block text-sm font-medium mb-2">Like Task Reward (coins)</Label>
                <Input
                  type="number"
                  value={adminSettings?.likeReward || 30}
                  onChange={(e) => {
                    // This would update local state in a real implementation
                  }}
                  className="w-full bg-surface-light border-gray-600 text-white"
                  data-testid="like-reward-input"
                />
              </div>
            </div>
            
            <Button
              onClick={handleUpdateSettings}
              disabled={updateSettingsMutation.isPending}
              className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-3 rounded-xl mt-6 transition-colors"
              data-testid="update-settings-button"
            >
              {updateSettingsMutation.isPending ? "Updating..." : "Update Settings"}
            </Button>
          </CardContent>
        </Card>

        {/* Manual Task Addition */}
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-6">Add Manual Task</h3>
            
            <div className="space-y-4">
              <div>
                <Label className="block text-sm font-medium mb-2">Task Type</Label>
                <Select value={taskType} onValueChange={setTaskType}>
                  <SelectTrigger className="w-full bg-surface-light border-gray-600 text-white" data-testid="task-type-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="follow">Follow Account</SelectItem>
                    <SelectItem value="like">Like Video</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label className="block text-sm font-medium mb-2">TikTok Username/Video URL</Label>
                <Input
                  type="text"
                  placeholder="@username or video URL"
                  value={taskTarget}
                  onChange={(e) => setTaskTarget(e.target.value)}
                  className="w-full bg-surface-light border-gray-600 text-white placeholder-gray-400"
                  data-testid="task-target-input"
                />
              </div>
              
              <div>
                <Label className="block text-sm font-medium mb-2">Reward (coins)</Label>
                <Input
                  type="number"
                  value={taskReward}
                  onChange={(e) => setTaskReward(Number(e.target.value))}
                  className="w-full bg-surface-light border-gray-600 text-white"
                  data-testid="task-reward-input"
                />
              </div>
              
              <div>
                <Label className="block text-sm font-medium mb-2">Required Completions</Label>
                <Input
                  type="number"
                  value={taskCompletions}
                  onChange={(e) => setTaskCompletions(Number(e.target.value))}
                  className="w-full bg-surface-light border-gray-600 text-white"
                  data-testid="task-completions-input"
                />
              </div>
            </div>
            
            <Button
              onClick={handleAddTask}
              disabled={addTaskMutation.isPending}
              className="w-full bg-secondary hover:bg-secondary/80 text-white font-bold py-3 rounded-xl mt-6 transition-colors"
              data-testid="add-task-button"
            >
              {addTaskMutation.isPending ? "Adding..." : "Add Task"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Active Tasks Management */}
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-6">Active Tasks Management</h3>
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="admin-tasks-table">
                <thead className="bg-surface-light">
                  <tr>
                    <th className="text-left py-4 px-6 font-medium text-gray-300">Task</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-300">Type</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-300">Progress</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-300">Reward</th>
                    <th className="text-left py-4 px-6 font-medium text-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {adminTasks && adminTasks.length > 0 ? (
                    adminTasks.map((task: any, index: number) => (
                      <tr key={task.id} className="border-b border-surface-light last:border-b-0" data-testid={`admin-task-row-${index}`}>
                        <td className="py-4 px-6">
                          <div className="font-medium" data-testid={`admin-task-target-${index}`}>{task.target}</div>
                          <div className="text-sm text-gray-400">
                            {task.type === "follow" ? "Follow account" : "Like video"}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            task.type === "follow" 
                              ? "bg-secondary/20 text-secondary"
                              : "bg-primary/20 text-primary"
                          }`}>
                            {task.type === "follow" ? "Follow" : "Like"}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-20 bg-surface-light rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  task.type === "follow" ? "bg-secondary" : "bg-primary"
                                }`}
                                style={{ width: `${(task.currentCompletions / task.completionsRequired) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-400" data-testid={`admin-task-progress-${index}`}>
                              {task.currentCompletions}/{task.completionsRequired}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-yellow-400 font-medium" data-testid={`admin-task-reward-${index}`}>
                            {task.reward} coins
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <Button
                            onClick={() => handleDeleteTask(task.id)}
                            disabled={deleteTaskMutation.isPending}
                            variant="ghost"
                            size="sm"
                            className="text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors"
                            data-testid={`delete-task-${index}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-400">
                        No tasks available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
