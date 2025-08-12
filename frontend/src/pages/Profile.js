import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import { User, Wallet, Trophy, Calendar, TrendingUp, Users, Gift } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const stats = [
    { label: 'Total Games', value: user.totalGamesPlayed, icon: Trophy, color: 'text-blue-600' },
    { label: 'Win Rate', value: `${user.winRate}%`, icon: TrendingUp, color: 'text-green-600' },
    { label: 'Total Earnings', value: `₹${user.totalEarnings.toLocaleString()}`, icon: Wallet, color: 'text-yellow-600' },
    { label: 'Referrals', value: user.referrals, icon: Users, color: 'text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Header */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-gradient-to-r from-blue-600 to-green-600 text-white text-2xl">
                    {user.username.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-bold">{user.username}</h1>
                  <p className="text-muted-foreground">{user.email}</p>
                  <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                      Active Player
                    </Badge>
                    <Badge variant="outline">
                      Member since {new Date(user.joinDate).toLocaleDateString()}
                    </Badge>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    ₹{user.balance.toLocaleString()}
                  </div>
                  <p className="text-sm text-muted-foreground">Current Balance</p>
                  <Button className="mt-2" size="sm">
                    <Wallet className="w-4 h-4 mr-2" />
                    Add Funds
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Account Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Account Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Username</label>
                  <p className="font-semibold">{user.username}</p>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <p className="font-semibold">{user.email}</p>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Member Since</label>
                  <p className="font-semibold">{new Date(user.joinDate).toLocaleDateString()}</p>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Account ID</label>
                  <p className="font-semibold font-mono">{user.id}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Gift className="w-5 h-5 mr-2" />
                  Referral Program
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Your Referral Code</label>
                  <div className="flex items-center space-x-2">
                    <code className="flex-1 p-2 bg-muted rounded text-center font-mono font-bold">
                      {user.referralCode}
                    </code>
                    <Button size="sm" variant="outline">
                      Copy
                    </Button>
                  </div>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Total Referrals</label>
                  <p className="font-semibold">{user.referrals} friends joined</p>
                </div>
                <Separator />
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Referral Earnings</label>
                  <p className="font-semibold text-green-600">₹{user.referralEarnings.toLocaleString()}</p>
                </div>
                <Button className="w-full" onClick={() => navigate('/referrals')}>
                  <Users className="w-4 h-4 mr-2" />
                  Invite Friends
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => navigate('/history')} variant="outline">
              <Trophy className="w-4 h-4 mr-2" />
              View Game History
            </Button>
            <Button onClick={() => navigate('/wallet')} variant="outline">
              <Wallet className="w-4 h-4 mr-2" />
              Manage Wallet
            </Button>
            <Button onClick={() => navigate('/settings')} variant="outline">
              <User className="w-4 h-4 mr-2" />
              Account Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;