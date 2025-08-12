import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Users, Play, Clock, DollarSign } from 'lucide-react';

const GameCard = ({ game, onPlay }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Live': return 'bg-green-500 hover:bg-green-600';
      case 'Upcoming': return 'bg-yellow-500 hover:bg-yellow-600';
      case 'Closed': return 'bg-red-500 hover:bg-red-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  const isPlayable = game.status === 'Live';

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img 
          src={game.icon} 
          alt={game.name} 
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <Badge className={`${getStatusColor(game.status)} text-white border-0`}>
            {game.status}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="bg-black/50 text-white border-0">
            {game.category}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg">{game.name}</h3>
            <p className="text-sm text-muted-foreground">{game.description}</p>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{game.players.toLocaleString()} playing</span>
            </div>
            <div className="flex items-center space-x-1 text-muted-foreground">
              <DollarSign className="w-4 h-4" />
              <span>₹{game.minBet}-{game.maxBet}</span>
            </div>
          </div>
          
          <Button 
            className="w-full" 
            disabled={!isPlayable}
            onClick={() => onPlay(game)}
          >
            {isPlayable ? (
              <>
                <Play className="w-4 h-4 mr-2" />
                Play Now
              </>
            ) : (
              <>
                <Clock className="w-4 h-4 mr-2" />
                {game.status}
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default GameCard;