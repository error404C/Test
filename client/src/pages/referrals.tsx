import { useQuery } from "@tanstack/react-query";
import { Users, Coins, Trophy, Copy, Share, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

interface ReferralsProps {
  user: any;
}

export function Referrals({ user }: ReferralsProps) {
  const { toast } = useToast();

  const { data: referrals } = useQuery({
    queryKey: ["/api/referrals", user.id],
    enabled: !!user.id,
  });

  const { data: adminSettings } = useQuery({
    queryKey: ["/api/admin/settings"],
  });

  const referralLink = `https://t.me/tiktokbooster_bot?ref=${user?.referralCode || ""}`;

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast({
      title: "Copied!",
      description: "Referral link copied to clipboard",
    });
  };

  const shareToTelegram = () => {
    const text = `🚀 Join TikTok Booster and get free coins to boost your profile! Use my referral link: ${referralLink}`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToWhatsApp = () => {
    const text = `🚀 Join TikTok Booster and get free coins to boost your profile! ${referralLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const shareToTwitter = () => {
    const text = `🚀 Join TikTok Booster and get free coins to boost your profile!`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(referralLink)}`, "_blank");
  };

  const totalReferrals = referrals?.length || 0;
  const totalEarned = referrals?.reduce((sum: number, ref: any) => sum + ref.bonusEarned, 0) || 0;
  const bonusPerReferral = adminSettings?.referralBonus || 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4" data-testid="referrals-title">Earn More with Referrals! 💰</h2>
        <p className="text-gray-300">Invite friends and earn coins for every successful referral</p>
      </div>

      {/* Referral Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="text-primary text-2xl w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-2" data-testid="total-referrals">{totalReferrals}</h3>
            <p className="text-gray-400">Total Referrals</p>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Coins className="text-yellow-500 text-2xl w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-2" data-testid="total-earned">{totalEarned.toLocaleString()}</h3>
            <p className="text-gray-400">Coins Earned</p>
          </CardContent>
        </Card>
        
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trophy className="text-secondary text-2xl w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold mb-2" data-testid="bonus-per-referral">{bonusPerReferral}</h3>
            <p className="text-gray-400">Coins per Referral</p>
          </CardContent>
        </Card>
      </div>

      {/* Referral Requirement Notice */}
      {!user?.hasCompletedFirstPurchase && (
        <Card className="bg-gradient-to-r from-orange-500/20 to-yellow-500/20 border border-orange-500/30 mb-8">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                <Lock className="text-orange-500 text-xl w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">Complete Your First Purchase to Unlock Referrals</h4>
                <p className="text-gray-300 mb-4">Make your first purchase of followers or likes to get access to your referral link and start earning bonus coins!</p>
                <Button className="bg-primary hover:bg-primary/80 text-white font-bold py-2 px-6 rounded-xl transition-colors">
                  Make First Purchase
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Referral Link Section */}
      {user?.hasCompletedFirstPurchase && (
        <Card className="bg-surface border-surface-light mb-8">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold mb-4">Your Referral Link</h3>
            <p className="text-gray-400 mb-6">
              Share this link with friends. You'll earn <strong className="text-yellow-400">{bonusPerReferral} coins</strong> for each person who joins and makes their first purchase!
            </p>
            
            <div className="flex items-center space-x-4 mb-6">
              <Input
                type="text"
                value={referralLink}
                readOnly
                className="flex-1 bg-surface-light border-gray-600 text-white"
                data-testid="referral-link-input"
              />
              <Button
                onClick={copyReferralLink}
                className="bg-primary hover:bg-primary/80 text-white font-bold py-3 px-6 rounded-xl transition-colors"
                data-testid="copy-referral-link"
              >
                <Copy className="mr-2 w-4 h-4" />
                Copy
              </Button>
            </div>

            {/* Social Share Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Button
                onClick={shareToTelegram}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors"
                data-testid="share-telegram"
              >
                <Share className="mr-2 w-4 h-4" />
                Share on Telegram
              </Button>
              <Button
                onClick={shareToWhatsApp}
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl transition-colors"
                data-testid="share-whatsapp"
              >
                <Share className="mr-2 w-4 h-4" />
                Share on WhatsApp
              </Button>
              <Button
                onClick={shareToTwitter}
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-xl transition-colors"
                data-testid="share-twitter"
              >
                <Share className="mr-2 w-4 h-4" />
                Share on Twitter
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Referral History */}
      <div>
        <h3 className="text-xl font-bold mb-6">Referral History</h3>
        <Card className="bg-surface border-surface-light">
          <CardContent className="p-0">
            {referrals && referrals.length > 0 ? (
              referrals
                .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((referral: any, index: number) => (
                  <div
                    key={referral.id}
                    className={`flex items-center justify-between p-6 ${
                      index < referrals.length - 1 ? "border-b border-surface-light" : ""
                    }`}
                    data-testid={`referral-${index}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                        <Users className="text-secondary w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium" data-testid={`referral-username-${index}`}>
                          {referral.referredUser?.username || "Unknown User"}
                        </p>
                        <p className="text-sm text-gray-400" data-testid={`referral-date-${index}`}>
                          Joined {formatDistanceToNow(new Date(referral.createdAt), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-500/20 text-green-500">
                        Earned
                      </span>
                      <div className="text-yellow-400 font-bold mt-1" data-testid={`referral-bonus-${index}`}>
                        +{referral.bonusEarned} coins
                      </div>
                    </div>
                  </div>
                ))
            ) : (
              <div className="p-6 text-center text-gray-400">
                <p>No referrals yet. Start sharing your link to earn coins!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
