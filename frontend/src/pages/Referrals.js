import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useToast } from '../hooks/use-toast';
import { 
  Users, 
  Gift, 
  Copy, 
  Share2, 
  Trophy, 
  Star, 
  DollarSign,
  Target,
  Award
} from 'lucide-react';

const Referrals = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [referralLink, setReferralLink] = useState(`https://onewin1.com/register?ref=${user?.referralCode || 'OW123456'}`);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast({
      title: "Link copied!",
      description: "Referral link has been copied to your clipboard.",
    });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    toast({
      title: "Code copied!",
      description: "Referral code has been copied to your clipboard.",
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join Onewin1.com',
        text: `Join me on Onewin1.com and get ₹1000 welcome bonus! Use my referral code: ${user.referralCode}`,
        url: referralLink,
      });
    } else {
      handleCopyLink();
    }
  };

  // Mock referral tiers
  const referralTiers = [
    { tier: 'Bronze', referrals: 0, bonus: '₹100', color: 'bg-orange-100 text-orange-800' },
    { tier: 'Silver', referrals: 5, bonus: '₹250', color: 'bg-gray-100 text-gray-800' },
    { tier: 'Gold', referrals: 10, bonus: '₹500', color: 'bg-yellow-100 text-yellow-800' },
    { tier: 'Platinum', referrals: 25, bonus: '₹1000', color: 'bg-purple-100 text-purple-800' },
    { tier: 'Diamond', referrals: 50, bonus: '₹2500', color: 'bg-blue-100 text-blue-800' }
  ];

  const currentTier = referralTiers.reduce((prev, current) => 
    user.referrals >= current.referrals ? current : prev
  );

  const nextTier = referralTiers.find(tier => tier.referrals > user.referrals);
  const progressToNext = nextTier ? (user.referrals / nextTier.referrals) * 100 : 100;

  const mockReferredFriends = [
    { name: 'Rajesh K.', joinDate: '2024-01-18', earnings: '₹100', status: 'Active' },
    { name: 'Priya S.', joinDate: '2024-01-16', earnings: '₹100', status: 'Active' },
    { name: 'Amit T.', joinDate: '2024-01-14', earnings: '₹100', status: 'Inactive' },
    { name: 'Sneha M.', joinDate: '2024-01-12', earnings: '₹100', status: 'Active' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Referral Program</h1>
            <p className="text-muted-foreground">
              Invite friends and earn rewards together!
            </p>
          </div>

          {/* Current Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold">{user.referrals}</div>
                <p className="text-sm text-muted-foreground">Total Referrals</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">₹{user.referralEarnings.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Total Earned</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Award className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-xl font-bold">{currentTier.tier}</div>
                <p className="text-sm text-muted-foreground">Current Tier</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                <div className="text-2xl font-bold">₹100</div>
                <p className="text-sm text-muted-foreground">Per Referral</p>
              </CardContent>
            </Card>
          </div>

          {/* Referral Link and Code */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Share2 className="w-5 h-5 mr-2" />
                Share Your Referral Link
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Referral Link</label>
                <div className="flex mt-1">
                  <Input 
                    value={referralLink} 
                    readOnly 
                    className="flex-1"
                  />
                  <Button onClick={handleCopyLink} className="ml-2">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-muted-foreground">Referral Code</label>
                <div className="flex mt-1">
                  <div className="flex-1 p-2 bg-muted rounded text-center font-mono font-bold">
                    {user.referralCode}
                  </div>
                  <Button onClick={handleCopyCode} className="ml-2">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button onClick={handleShare} className="flex-1">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Link
                </Button>
                <Button variant="outline" className="flex-1">
                  <Gift className="w-4 h-4 mr-2" />
                  Invite via WhatsApp
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tier Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                Tier Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge className={currentTier.color}>
                      {currentTier.tier}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      Current tier bonus: {currentTier.bonus} per referral
                    </p>
                  </div>
                  {nextTier && (
                    <div className="text-right">
                      <p className="font-semibold">Next: {nextTier.tier}</p>
                      <p className="text-sm text-muted-foreground">
                        {nextTier.referrals - user.referrals} more referrals needed
                      </p>
                    </div>
                  )}
                </div>
                
                {nextTier && (
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{user.referrals} referrals</span>
                      <span>{nextTier.referrals} referrals</span>
                    </div>
                    <Progress value={progressToNext} className="h-2" />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* How It Works */}
          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Share2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">1. Share Your Code</h3>
                  <p className="text-sm text-muted-foreground">
                    Share your unique referral code or link with friends
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">2. Friend Joins</h3>
                  <p className="text-sm text-muted-foreground">
                    Your friend signs up using your referral code
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Gift className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">3. Earn Rewards</h3>
                  <p className="text-sm text-muted-foreground">
                    Both you and your friend get bonus rewards!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Referred Friends */}
          <Card>
            <CardHeader>
              <CardTitle>Your Referred Friends</CardTitle>
            </CardHeader>
            <CardContent>
              {mockReferredFriends.length > 0 ? (
                <div className="space-y-3">
                  {mockReferredFriends.map((friend, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-semibold">{friend.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Joined on {friend.joinDate}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-green-600">{friend.earnings}</p>
                        <Badge 
                          variant={friend.status === 'Active' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {friend.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No referrals yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start inviting friends to earn rewards together!
                  </p>
                  <Button onClick={handleShare}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Now
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Referrals;