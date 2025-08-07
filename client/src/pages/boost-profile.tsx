import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Users, Heart, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { api } from "@/lib/api";
import { formatDistanceToNow } from "date-fns";

interface BoostProfileProps {
  user: any;
}

export function BoostProfile({ user }: BoostProfileProps) {
  const { toast } = useToast();
  const [followersUsername, setFollowersUsername] = useState("");
  const [likesVideoUrl, setLikesVideoUrl] = useState("");

  const { data: purchases } = useQuery({
    queryKey: ["/api/purchases", user.id],
    enabled: !!user.id,
  });

  const purchaseMutation = useMutation({
    mutationFn: api.createPurchase,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/purchases"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", user.id] });
      setFollowersUsername("");
      setLikesVideoUrl("");
      toast({
        title: "Purchase Successful!",
        description: "Your order is being processed.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Purchase Failed",
        description: error.message || "Insufficient coins or invalid data",
        variant: "destructive",
      });
    },
  });

  const handleFollowersPurchase = (quantity: number, cost: number) => {
    if (!followersUsername.trim()) {
      toast({
        title: "Username Required",
        description: "Please enter your TikTok username",
        variant: "destructive",
      });
      return;
    }

    const username = followersUsername.startsWith("@") ? followersUsername : `@${followersUsername}`;
    
    purchaseMutation.mutate({
      userId: user.id,
      type: "followers",
      quantity,
      cost,
      target: username,
    });
  };

  const handleLikesPurchase = (quantity: number, cost: number) => {
    if (!likesVideoUrl.trim()) {
      toast({
        title: "Video URL Required",
        description: "Please enter your TikTok video URL",
        variant: "destructive",
      });
      return;
    }

    purchaseMutation.mutate({
      userId: user.id,
      type: "likes",
      quantity,
      cost,
      target: likesVideoUrl,
    });
  };

  const followersPackages = [
    { quantity: 10, cost: 200, priceEach: 20 },
    { quantity: 50, cost: 800, priceEach: 16, popular: true },
    { quantity: 100, cost: 1400, priceEach: 14 },
  ];

  const likesPackages = [
    { quantity: 50, cost: 100, priceEach: 2 },
    { quantity: 200, cost: 300, priceEach: 1.5, popular: true },
    { quantity: 500, cost: 600, priceEach: 1.2 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4" data-testid="boost-profile-title">Boost Your TikTok Profile</h2>
        <p className="text-gray-300">Use your coins to get real followers and likes for your content</p>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Followers Package */}
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="text-secondary text-3xl w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Get Followers</h3>
              <p className="text-gray-400">Boost your follower count with real, active users</p>
            </div>

            <div className="space-y-4 mb-6">
              {followersPackages.map((pkg, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-xl transition-colors ${
                    pkg.popular 
                      ? "bg-surface-light border-2 border-primary" 
                      : "bg-surface-light hover:bg-surface-light/80"
                  }`}
                  data-testid={`followers-package-${index}`}
                >
                  <div>
                    <div className="font-bold">{pkg.quantity} Followers</div>
                    <div className="text-sm text-gray-400">
                      {pkg.popular ? "Best value package" : "High quality accounts"}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-yellow-400">{pkg.cost} coins</div>
                    <div className="text-sm text-gray-400">{pkg.priceEach} coins each</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <Label className="block text-sm font-medium mb-2">TikTok Username</Label>
              <Input
                type="text"
                placeholder="@yourusername"
                value={followersUsername}
                onChange={(e) => setFollowersUsername(e.target.value)}
                className="w-full bg-surface-light border-gray-600 text-white placeholder-gray-400"
                data-testid="followers-username-input"
              />
            </div>

            <div className="space-y-2">
              {followersPackages.map((pkg, index) => (
                <Button
                  key={index}
                  onClick={() => handleFollowersPurchase(pkg.quantity, pkg.cost)}
                  disabled={purchaseMutation.isPending || user.coinBalance < pkg.cost}
                  className="w-full bg-secondary hover:bg-secondary/80 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50"
                  data-testid={`buy-followers-${pkg.quantity}`}
                >
                  {purchaseMutation.isPending ? "Processing..." : `Get ${pkg.quantity} Followers - ${pkg.cost} coins`}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Likes Package */}
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="text-primary text-3xl w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Get Likes</h3>
              <p className="text-gray-400">Increase engagement on your videos instantly</p>
            </div>

            <div className="space-y-4 mb-6">
              {likesPackages.map((pkg, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-xl transition-colors ${
                    pkg.popular 
                      ? "bg-surface-light border-2 border-primary" 
                      : "bg-surface-light hover:bg-surface-light/80"
                  }`}
                  data-testid={`likes-package-${index}`}
                >
                  <div>
                    <div className="font-bold">{pkg.quantity} Likes</div>
                    <div className="text-sm text-gray-400">
                      {pkg.popular ? "Popular choice" : index === 0 ? "Quick boost" : "Viral boost"}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-yellow-400">{pkg.cost} coins</div>
                    <div className="text-sm text-gray-400">{pkg.priceEach} coins each</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <Label className="block text-sm font-medium mb-2">TikTok Video URL</Label>
              <Input
                type="url"
                placeholder="https://tiktok.com/@user/video/..."
                value={likesVideoUrl}
                onChange={(e) => setLikesVideoUrl(e.target.value)}
                className="w-full bg-surface-light border-gray-600 text-white placeholder-gray-400"
                data-testid="likes-video-url-input"
              />
            </div>

            <div className="space-y-2">
              {likesPackages.map((pkg, index) => (
                <Button
                  key={index}
                  onClick={() => handleLikesPurchase(pkg.quantity, pkg.cost)}
                  disabled={purchaseMutation.isPending || user.coinBalance < pkg.cost}
                  className="w-full bg-primary hover:bg-primary/80 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50"
                  data-testid={`buy-likes-${pkg.quantity}`}
                >
                  {purchaseMutation.isPending ? "Processing..." : `Get ${pkg.quantity} Likes - ${pkg.cost} coins`}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Purchase History */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-6">Recent Orders</h3>
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-0">
            {purchases && purchases.length > 0 ? (
              purchases
                .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((purchase: any, index: number) => (
                  <div
                    key={purchase.id}
                    className={`flex items-center justify-between p-6 ${
                      index < purchases.length - 1 ? "border-b border-surface-light" : ""
                    }`}
                    data-testid={`purchase-${index}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        purchase.type === "followers" ? "bg-secondary/20" : "bg-primary/20"
                      }`}>
                        {purchase.type === "followers" ? (
                          <Users className="text-secondary w-5 h-5" />
                        ) : (
                          <Heart className="text-primary w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium" data-testid={`purchase-description-${index}`}>
                          {purchase.quantity} {purchase.type} for {purchase.target}
                        </p>
                        <p className="text-sm text-gray-400" data-testid={`purchase-date-${index}`}>
                          {formatDistanceToNow(new Date(purchase.createdAt), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span 
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          purchase.status === "completed"
                            ? "bg-green-500/20 text-green-500"
                            : "bg-yellow-500/20 text-yellow-500"
                        }`}
                        data-testid={`purchase-status-${index}`}
                      >
                        {purchase.status === "completed" ? "Completed" : "Processing"}
                      </span>
                      {purchase.status === "processing" && (
                        <div className="text-sm text-gray-400 mt-1" data-testid={`purchase-progress-${index}`}>
                          {purchase.currentProgress}/{purchase.quantity} completed
                        </div>
                      )}
                    </div>
                  </div>
                ))
            ) : (
              <div className="p-6 text-center text-gray-400">
                <p>No purchases yet. Start boosting your profile!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
