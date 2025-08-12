// Mock data for the gaming website

export const mockUser = {
  id: '1',
  username: 'gamer123',
  email: 'user@onewin1.com',
  balance: 15420.50,
  totalEarnings: 25830.75,
  totalGamesPlayed: 147,
  winRate: 67.3,
  joinDate: '2024-01-15',
  referralCode: 'OW123456',
  referralEarnings: 2340.80,
  referrals: 12
};

export const mockGames = [
  {
    id: 'ludo',
    name: 'Ludo',
    status: 'Live',
    players: 1247,
    icon: 'https://images.unsplash.com/photo-1649768443311-e89ff7c2168f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxkaWNlJTIwY2FyZHN8ZW58MHx8fHwxNzU0OTgyOTY1fDA&ixlib=rb-4.1.0&q=85',
    category: 'Board',
    minBet: 10,
    maxBet: 5000,
    description: 'Classic board game with real money betting'
  },
  {
    id: 'aviator',
    name: 'Aviator',
    status: 'Live',
    players: 3521,
    icon: 'https://images.unsplash.com/photo-1554104365-0338ddaf81f4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxzbG90JTIwbWFjaGluZXxlbnwwfHx8fDE3NTQ5ODI5NzB8MA&ixlib=rb-4.1.0&q=85',
    category: 'Crash',
    minBet: 1,
    maxBet: 10000,
    description: 'Watch the plane fly and cash out before it crashes'
  },
  {
    id: 'color-prediction',
    name: 'Color Prediction',
    status: 'Live',
    players: 892,
    icon: 'https://images.unsplash.com/photo-1627831389670-d20f5a01c536?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxyb3VsZXR0ZSUyMHdoZWVsfGVufDB8fHx8MTc1NDk4Mjk3NXww&ixlib=rb-4.1.0&q=85',
    category: 'Prediction',
    minBet: 10,
    maxBet: 1000,
    description: 'Predict the next color and win big'
  },
  {
    id: 'mines',
    name: 'Mines',
    status: 'Live',
    players: 567,
    icon: 'https://images.unsplash.com/photo-1518133120397-258d5eb470c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxkaWNlJTIwY2FyZHN8ZW58MHx8fHwxNzU0OTgyOTY1fDA&ixlib=rb-4.1.0&q=85',
    category: 'Strategy',
    minBet: 5,
    maxBet: 2000,
    description: 'Navigate the minefield and multiply your winnings'
  },
  {
    id: 'spin-wheel',
    name: 'Spin Wheel',
    status: 'Live',
    players: 1834,
    icon: 'https://images.unsplash.com/photo-1592602944193-0848995f4b5a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxyb3VsZXR0ZSUyMHdoZWVsfGVufDB8fHx8MTc1NDk4Mjk3NXww&ixlib=rb-4.1.0&q=85',
    category: 'Wheel',
    minBet: 10,
    maxBet: 5000,
    description: 'Spin the wheel of fortune for amazing prizes'
  },
  {
    id: 'teen-patti',
    name: 'Teen Patti',
    status: 'Live',
    players: 2156,
    icon: 'https://images.unsplash.com/photo-1561713523-5a98e68156fe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxkaWNlJTIwY2FyZHN8ZW58MHx8fHwxNzU0OTgyOTY1fDA&ixlib=rb-4.1.0&q=85',
    category: 'Card',
    minBet: 25,
    maxBet: 10000,
    description: 'Traditional Indian card game with modern twist'
  },
  {
    id: 'dragon-tiger',
    name: 'Dragon Tiger',
    status: 'Live',
    players: 987,
    icon: 'https://images.unsplash.com/photo-1561713474-9a035cb7466b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHw0fHxkaWNlJTIwY2FyZHN8ZW58MHx8fHwxNzU0OTgyOTY1fDA&ixlib=rb-4.1.0&q=85',
    category: 'Card',
    minBet: 10,
    maxBet: 5000,
    description: 'Simple and exciting Dragon vs Tiger card game'
  },
  {
    id: 'win-case',
    name: 'Win Case',
    status: 'Upcoming',
    players: 0,
    icon: 'https://images.unsplash.com/photo-1566563255308-753861417000?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxzbG90JTIwbWFjaGluZXxlbnwwfHx8fDE3NTQ5ODI5NzB8MA&ixlib=rb-4.1.0&q=85',
    category: 'Case',
    minBet: 50,
    maxBet: 1000,
    description: 'Open cases to win exclusive prizes and rewards'
  },
  {
    id: 'head-tail',
    name: 'Head or Tail',
    status: 'Live',
    players: 432,
    icon: 'https://images.unsplash.com/photo-1679057001914-59ab4131dfff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBpY29uc3xlbnwwfHx8fDE3NTQ5ODI5NDJ8MA&ixlib=rb-4.1.0&q=85',
    category: 'Prediction',
    minBet: 1,
    maxBet: 500,
    description: 'Simple coin toss prediction game'
  },
  {
    id: 'snake-ladders',
    name: 'Snake & Ladders',
    status: 'Closed',
    players: 0,
    icon: 'https://images.unsplash.com/photo-1614680376739-414d95ff43df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwzfHxnYW1pbmclMjBpY29uc3xlbnwwfHx8fDE3NTQ5ODI5NDJ8MA&ixlib=rb-4.1.0&q=85',
    category: 'Board',
    minBet: 20,
    maxBet: 2000,
    description: 'Classic snake and ladders with betting elements'
  }
];

export const mockGameHistory = [
  {
    id: 1,
    game: 'Aviator',
    betAmount: 100,
    winAmount: 245,
    multiplier: 2.45,
    result: 'Win',
    date: '2024-01-20 14:30',
    profit: 145
  },
  {
    id: 2,
    game: 'Teen Patti',
    betAmount: 250,
    winAmount: 0,
    multiplier: 0,
    result: 'Loss',
    date: '2024-01-20 13:15',
    profit: -250
  },
  {
    id: 3,
    game: 'Color Prediction',
    betAmount: 50,
    winAmount: 100,
    multiplier: 2.0,
    result: 'Win',
    date: '2024-01-20 12:45',
    profit: 50
  },
  {
    id: 4,
    game: 'Ludo',
    betAmount: 200,
    winAmount: 800,
    multiplier: 4.0,
    result: 'Win',
    date: '2024-01-20 11:20',
    profit: 600
  },
  {
    id: 5,
    game: 'Mines',
    betAmount: 75,
    winAmount: 0,
    multiplier: 0,
    result: 'Loss',
    date: '2024-01-20 10:30',
    profit: -75
  }
];

export const mockNotifications = [
  {
    id: 1,
    type: 'win',
    message: 'Congratulations! You won ₹245 in Aviator',
    time: '5 minutes ago',
    read: false
  },
  {
    id: 2,
    type: 'bonus',
    message: 'Welcome bonus of ₹500 credited to your account',
    time: '1 hour ago',
    read: false
  },
  {
    id: 3,
    type: 'referral',
    message: 'Your friend joined using your referral code! Earn ₹100',
    time: '2 hours ago',
    read: true
  }
];

export const mockUpcomingGames = [
  {
    id: 1,
    name: 'Weekly Tournament',
    game: 'Teen Patti',
    prize: '₹50,000',
    startTime: '2024-01-25 18:00',
    participants: 234,
    entryFee: 500
  },
  {
    id: 2,
    name: 'Aviator Championship',
    game: 'Aviator',
    prize: '₹1,00,000',
    startTime: '2024-01-27 20:00',
    participants: 567,
    entryFee: 1000
  }
];