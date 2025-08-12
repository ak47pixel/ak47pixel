import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockGames, mockUpcomingGames } from '../data/mock';
import GameCard from '../components/GameCard';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { TrendingUp, Users, Trophy, Gift, Zap, Star, Play } from 'lucide-react';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Board', 'Card', 'Prediction', 'Wheel', 'Strategy', 'Crash', 'Case'];
  const liveGames = mockGames.filter(game => game.status === 'Live');
  const filteredGames = selectedCategory === 'All' 
    ? liveGames 
    : liveGames.filter(game => game.category === selectedCategory);

  const handlePlayGame = (game) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/game/${game.id}`);
  };

  const stats = [
    { label: 'Active Players', value: '12,547', icon: Users, color: 'text-blue-600' },
    { label: 'Games Available', value: '10', icon: Trophy, color: 'text-green-600' },
    { label: 'Total Winnings Today', value: '₹2.5M', icon: TrendingUp, color: 'text-yellow-600' },
    { label: 'Bonuses Given', value: '₹850K', icon: Gift, color: 'text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Onewin1.com
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience the thrill of real-money gaming with our exciting collection of games. 
              Join thousands of players and win big today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user ? (
                <>
                  <Button size="lg" onClick={() => navigate('/register')} className="text-lg px-8">
                    <Zap className="w-5 h-5 mr-2" />
                    Start Playing Now
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => navigate('/games')} className="text-lg px-8">
                    <Star className="w-5 h-5 mr-2" />
                    Explore Games
                  </Button>
                </>
              ) : (
                <Button size="lg" onClick={() => navigate('/games')} className="text-lg px-8">
                  <Play className="w-5 h-5 mr-2" />
                  Play Games
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Live Games Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Live Games</h2>
            <Button variant="outline" onClick={() => navigate('/games')}>
              View All Games
            </Button>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.slice(0, 8).map(game => (
              <GameCard key={game.id} game={game} onPlay={handlePlayGame} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Tournaments */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Upcoming Tournaments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {mockUpcomingGames.map(tournament => (
              <Card key={tournament.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{tournament.name}</CardTitle>
                    <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white">
                      {tournament.game}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Prize Pool:</span>
                      <span className="font-semibold text-green-600">{tournament.prize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Entry Fee:</span>
                      <span className="font-semibold">₹{tournament.entryFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Participants:</span>
                      <span className="font-semibold">{tournament.participants}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Starts:</span>
                      <span className="font-semibold">{tournament.startTime}</span>
                    </div>
                    <Button className="w-full mt-4">
                      Join Tournament
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Onewin1.com?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Instant Payouts</h3>
                <p className="text-muted-foreground">
                  Get your winnings instantly with our secure and fast payout system.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fair Gaming</h3>
                <p className="text-muted-foreground">
                  All our games are provably fair with transparent algorithms.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Daily Bonuses</h3>
                <p className="text-muted-foreground">
                  Enjoy daily login bonuses and special promotional offers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;