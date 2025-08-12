# Onewin1.com Gaming Platform - API Contracts & Integration Plan

## Overview
This document outlines the frontend-only implementation completed and the plan for backend integration for the Onewin1.com gaming platform.

## ✅ Frontend Implementation Completed

### 🎯 Core Features Implemented
1. **Professional Gaming Website UI** - Resembles real-money gaming platforms like 1Win, 1xBet
2. **Responsive Design** - Works on desktop and mobile
3. **10 Games Interface** - All requested games with proper UI
4. **User Authentication UI** - Login/Registration forms with validation
5. **Theme System** - Dark/Light mode toggle
6. **Navigation** - Complete header with all required pages

### 🎮 Games Implemented (Frontend Only)
1. **Ludo** - Board game with dice and cards imagery
2. **Aviator** - Crash game with slot machine imagery  
3. **Color Prediction** - Roulette wheel imagery
4. **Mines** - Strategy game with poker cards imagery
5. **Spin Wheel** - Wheel game with roulette imagery
6. **Teen Patti** - Card game with casino cards imagery
7. **Dragon Tiger** - Card game with dice imagery
8. **Win Case** - Case opening with slot machine imagery
9. **Head or Tail** - Coin flip with gaming icons
10. **Snake & Ladders** - Board game with gaming interface

### 📱 Pages Implemented
- **Home** - Hero section, stats, live games, tournaments, features
- **Games** - All games with filtering, search, categories
- **Login** - Professional login form with validation
- **Register** - Complete registration with terms acceptance
- **Profile** - User dashboard with stats and referral info
- **Game History** - Transaction history with filters
- **Referrals** - Complete referral system UI

### 🗃️ Mock Data Structure
Located in `/app/frontend/src/data/mock.js`:
- **mockUser** - User profile, balance, stats, referral data
- **mockGames** - 10 games with status, players, betting ranges
- **mockGameHistory** - Win/loss records, profits, dates
- **mockNotifications** - System notifications
- **mockUpcomingGames** - Tournament data

### 🎨 Design Features
- **Professional color scheme** - Blue to green gradients, avoiding dark gradients
- **Lucide React icons** - Professional icon system
- **Shadcn/ui components** - Modern UI components
- **Responsive grid layouts** - Mobile-first design
- **Professional gaming imagery** - High-quality game icons
- **Status badges** - Live, Upcoming, Closed game states
- **Interactive elements** - Hover effects, transitions

## 🔧 Backend Integration Plan

### 🛠️ Technology Stack
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Frontend**: React (existing)

### 📊 Database Models Required

#### User Model
```python
class User(BaseModel):
    id: str
    username: str
    email: str
    password_hash: str
    balance: float = 1000.0  # Welcome bonus
    total_earnings: float = 0.0
    total_games_played: int = 0
    win_rate: float = 0.0
    join_date: datetime
    referral_code: str
    referral_earnings: float = 0.0
    referrals: int = 0
    is_active: bool = True
    created_at: datetime
    updated_at: datetime
```

#### Game Model
```python
class Game(BaseModel):
    id: str
    name: str
    category: str
    status: str  # Live, Upcoming, Closed
    players: int = 0
    min_bet: float
    max_bet: float
    description: str
    icon_url: str
    is_active: bool = True
```

#### GameHistory Model
```python
class GameHistory(BaseModel):
    id: str
    user_id: str
    game_id: str
    game_name: str
    bet_amount: float
    win_amount: float
    multiplier: float
    result: str  # Win, Loss
    profit: float
    created_at: datetime
```

#### Tournament Model
```python
class Tournament(BaseModel):
    id: str
    name: str
    game_id: str
    prize_pool: float
    entry_fee: float
    start_time: datetime
    end_time: datetime
    participants: int = 0
    max_participants: int
    status: str  # Upcoming, Live, Completed
```

### 🔗 API Endpoints Required

#### Authentication APIs
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me
PUT /api/auth/profile
```

#### Game APIs
```
GET /api/games - Get all games with filters
GET /api/games/{game_id} - Get specific game
POST /api/games/{game_id}/play - Play game (place bet)
GET /api/games/{game_id}/history - Game specific history
```

#### User APIs
```
GET /api/user/profile - Get user profile
PUT /api/user/profile - Update profile
GET /api/user/balance - Get wallet balance
POST /api/user/deposit - Add funds
POST /api/user/withdraw - Withdraw funds
GET /api/user/history - Get game history
```

#### Referral APIs
```
GET /api/referrals/stats - Get referral statistics
POST /api/referrals/generate-code - Generate new referral code
GET /api/referrals/friends - Get referred friends list
```

#### Tournament APIs
```
GET /api/tournaments - Get upcoming tournaments
POST /api/tournaments/{id}/join - Join tournament
GET /api/tournaments/{id}/leaderboard - Get tournament standings
```

### 🔄 Frontend Integration Changes Required

#### Replace Mock Data with API Calls
1. **AuthContext** - Replace mock login/register with real API calls
2. **Games Page** - Fetch games from `/api/games`
3. **Profile Page** - Fetch user data from `/api/user/profile`
4. **Game History** - Fetch from `/api/user/history`
5. **Referrals** - Fetch from `/api/referrals/stats`

#### Add Loading States
- Add loading spinners for API calls
- Add error handling for failed requests
- Add success/error toasts for user feedback

#### Add Real-time Features
- WebSocket connection for live game updates
- Real-time player counts
- Live tournament updates
- Instant balance updates

### 🎯 Game Logic Implementation

#### Game Mechanics (Backend)
1. **Aviator** - Multiplier crash game with random algorithm
2. **Color Prediction** - Red/Green/Blue prediction with odds
3. **Teen Patti** - Card game logic with hand rankings
4. **Ludo** - Turn-based board game mechanics
5. **Mines** - Grid-based multiplier game
6. **Spin Wheel** - Weighted probability wheel
7. **Dragon Tiger** - Simple card comparison
8. **Head or Tail** - 50/50 coin flip
9. **Win Case** - Case opening with item rarity system
10. **Snake & Ladders** - Classic board game with betting

#### Payment Integration
- Razorpay/Stripe integration for deposits
- UPI/Wallet integration for Indian market
- Withdrawal processing system
- Transaction history tracking

### 🔐 Security Requirements
- JWT authentication
- Password hashing (bcrypt)
- Rate limiting for API calls
- Input validation and sanitization
- CORS configuration
- Environment variable management

### 📱 Additional Features for Backend
1. **Admin Panel** - Game management, user management
2. **Analytics** - User behavior tracking, game performance
3. **Notifications** - Push notifications for wins/bonuses
4. **KYC System** - Identity verification for withdrawals
5. **Responsible Gaming** - Deposit limits, time limits
6. **Multi-language Support** - Hindi, English support

## 🚀 Implementation Priority

### Phase 1: Core Backend
1. User authentication system
2. Basic game APIs
3. Wallet/balance management
4. Game history tracking

### Phase 2: Game Logic
1. Implement simple games (Aviator, Color Prediction)
2. Add complex games (Teen Patti, Ludo)
3. Tournament system
4. Real-time updates

### Phase 3: Advanced Features
1. Payment gateway integration
2. Admin panel
3. Analytics dashboard
4. Mobile app optimization

## 📝 Notes
- All mock data is clearly separated in `mock.js` for easy replacement
- Frontend is fully functional with browser storage
- Professional design matches real gaming platforms
- Ready for immediate backend integration
- All 10 requested games have complete UI implementations