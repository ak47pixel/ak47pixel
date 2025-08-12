import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { mockGameHistory } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar, TrendingUp, TrendingDown, Filter, Download } from 'lucide-react';

const GameHistory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [filterGame, setFilterGame] = useState('all');
  const [filterResult, setFilterResult] = useState('all');

  if (!user) {
    navigate('/login');
    return null;
  }

  const filteredHistory = mockGameHistory.filter(record => {
    const gameMatch = filterGame === 'all' || record.game.toLowerCase() === filterGame.toLowerCase();
    const resultMatch = filterResult === 'all' || record.result.toLowerCase() === filterResult.toLowerCase();
    return gameMatch && resultMatch;
  });

  const totalProfit = filteredHistory.reduce((sum, record) => sum + record.profit, 0);
  const wins = filteredHistory.filter(record => record.result === 'Win').length;
  const losses = filteredHistory.filter(record => record.result === 'Loss').length;
  const winRate = filteredHistory.length > 0 ? ((wins / filteredHistory.length) * 100).toFixed(1) : 0;

  const uniqueGames = [...new Set(mockGameHistory.map(record => record.game))];

  const getResultBadge = (result, profit) => {
    if (result === 'Win') {
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Win</Badge>;
    }
    return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">Loss</Badge>;
  };

  const getProfitDisplay = (profit) => {
    const isPositive = profit > 0;
    return (
      <span className={isPositive ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
        {isPositive ? '+' : ''}₹{profit.toLocaleString()}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Game History</h1>
            <p className="text-muted-foreground">Track your gaming performance and earnings</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{filteredHistory.length}</div>
                <p className="text-sm text-muted-foreground">Total Games</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{wins}</div>
                <p className="text-sm text-muted-foreground">Wins</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{losses}</div>
                <p className="text-sm text-muted-foreground">Losses</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold">{winRate}%</div>
                <p className="text-sm text-muted-foreground">Win Rate</p>
              </CardContent>
            </Card>
          </div>

          {/* Profit Summary */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {totalProfit >= 0 ? (
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  ) : (
                    <TrendingDown className="w-6 h-6 text-red-600" />
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Total Profit/Loss</p>
                    <p className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {totalProfit >= 0 ? '+' : ''}₹{totalProfit.toLocaleString()}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Game</label>
                  <Select value={filterGame} onValueChange={setFilterGame}>
                    <SelectTrigger className="w-full sm:w-40">
                      <SelectValue placeholder="All Games" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Games</SelectItem>
                      {uniqueGames.map(game => (
                        <SelectItem key={game} value={game}>{game}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Result</label>
                  <Select value={filterResult} onValueChange={setFilterResult}>
                    <SelectTrigger className="w-full sm:w-32">
                      <SelectValue placeholder="All Results" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Results</SelectItem>
                      <SelectItem value="win">Wins</SelectItem>
                      <SelectItem value="loss">Losses</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end space-x-2">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setFilterGame('all');
                      setFilterResult('all');
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* History Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Games</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredHistory.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Game</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Bet Amount</TableHead>
                        <TableHead>Multiplier</TableHead>
                        <TableHead>Win Amount</TableHead>
                        <TableHead>Result</TableHead>
                        <TableHead>Profit/Loss</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredHistory.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell className="font-medium">{record.game}</TableCell>
                          <TableCell>{record.date}</TableCell>
                          <TableCell>₹{record.betAmount.toLocaleString()}</TableCell>
                          <TableCell>
                            {record.multiplier > 0 ? `${record.multiplier}x` : '-'}
                          </TableCell>
                          <TableCell>₹{record.winAmount.toLocaleString()}</TableCell>
                          <TableCell>{getResultBadge(record.result, record.profit)}</TableCell>
                          <TableCell>{getProfitDisplay(record.profit)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No games found</h3>
                  <p className="text-muted-foreground mb-4">
                    {filterGame !== 'all' || filterResult !== 'all' 
                      ? 'Try adjusting your filters to see more results.'
                      : 'Start playing games to see your history here.'
                    }
                  </p>
                  <Button onClick={() => navigate('/games')}>
                    Start Playing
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

export default GameHistory;