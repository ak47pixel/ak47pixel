import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockGames } from '../data/mock';
import GameCard from '../components/GameCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Search, Filter } from 'lucide-react';

const Games = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const categories = ['All', 'Board', 'Card', 'Prediction', 'Wheel', 'Strategy', 'Crash', 'Case'];
  const statuses = ['All', 'Live', 'Upcoming', 'Closed'];

  const filteredGames = mockGames.filter(game => {
    const matchesSearch = game.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         game.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || game.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handlePlayGame = (game) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/game/${game.id}`);
  };

  const getStatusCount = (status) => {
    return mockGames.filter(game => status === 'All' || game.status === status).length;
  };

  const getCategoryCount = (category) => {
    return mockGames.filter(game => category === 'All' || game.category === category).length;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">All Games</h1>
          <p className="text-muted-foreground text-lg">
            Choose from our exciting collection of {mockGames.length} games
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search games..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Status Filter */}
          <div className="text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Filter by Status</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {statuses.map(status => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                  className="relative"
                >
                  {status}
                  <Badge 
                    variant="secondary" 
                    className="ml-2 text-xs"
                  >
                    {getStatusCount(status)}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Filter by Category</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="relative"
                >
                  {category}
                  <Badge 
                    variant="secondary" 
                    className="ml-2 text-xs"
                  >
                    {getCategoryCount(category)}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-muted-foreground text-center">
            Showing {filteredGames.length} of {mockGames.length} games
            {searchTerm && ` for "${searchTerm}"`}
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {selectedStatus !== 'All' && ` with status ${selectedStatus}`}
          </p>
        </div>

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map(game => (
              <GameCard key={game.id} game={game} onPlay={handlePlayGame} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Filter className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No games found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Games;