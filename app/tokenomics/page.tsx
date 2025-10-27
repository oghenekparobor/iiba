import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { 
  TrendingUp, 
  ShoppingCart, 
  Trophy, 
  Coins,
  Target,
  Users,
  Gift,
  Flame,
  Lock,
  PieChart,
  Zap,
  Star,
  Award,
  Calendar,
  TrendingDown,
  CheckCircle2
} from 'lucide-react';
import { Card } from '@/components/ui/Card';

export default function TokenomicsPage() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-bg-dark pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary-purple via-accent-pink to-primary-blue relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center text-5xl font-black text-white shadow-[0_0_50px_rgba(139,92,246,0.5)] mx-auto mb-6">
              $B
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-white">
              $BATTLE Token Economy
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto">
              Earn-First Model with Limited Purchase Option
            </p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto italic">
              &quot;Earning is rewarding. Buying is convenient. Playing is everything.&quot;
            </p>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-16 bg-bg-darker">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <div className="text-4xl font-black text-gradient mb-2">1B</div>
                <p className="text-text-muted">Total Supply</p>
              </Card>
              <Card className="text-center">
                <div className="text-4xl font-black text-green-400 mb-2">45%</div>
                <p className="text-text-muted">Player Rewards</p>
              </Card>
              <Card className="text-center">
                <div className="text-4xl font-black text-accent-gold mb-2">80%+</div>
                <p className="text-text-muted">Earned via Play</p>
              </Card>
              <Card className="text-center">
                <div className="text-4xl font-black text-primary-purple mb-2">50%</div>
                <p className="text-text-muted">Burn Rate</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Earning Methods */}
        <section className="py-20 bg-bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-center text-gradient">
              How to Earn $BATTLE
            </h2>
            <p className="text-xl text-text-secondary text-center mb-12 max-w-3xl mx-auto">
              Primary path to token acquisition - designed to reward active players
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Battle Rewards */}
              <Card hover className="border-green-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Battle Rewards</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-green-400" />
                    <span>Win Ranked: 5-15 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>Beat +500 ELO: 12 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-accent-gold" />
                    <span>10-win streak: +50% bonus</span>
                  </p>
                  <p className="text-xs text-text-muted mt-3">
                    Even losses give 1-2 $BATTLE for effort
                  </p>
                </div>
              </Card>

              {/* Daily Quests */}
              <Card hover className="border-blue-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Daily Quests</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span>Easy: 5 $BATTLE each</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span>Medium: 10 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                    <span>Hard: 20 $BATTLE</span>
                  </p>
                  <p className="text-sm text-accent-gold mt-3 font-semibold">
                    50-100 $BATTLE/day guaranteed
                  </p>
                </div>
              </Card>

              {/* Tournaments */}
              <Card hover className="border-purple-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <Trophy className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Tournaments</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-400" />
                    <span>8-player: 64 $BATTLE (1st)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-400" />
                    <span>32-player: 640 $BATTLE (1st)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-400" />
                    <span>Monthly: 20,000 pool</span>
                  </p>
                  <p className="text-xs text-text-muted mt-3">
                    Entry: 20-100 $BATTLE
                  </p>
                </div>
              </Card>

              {/* Weekly Challenges */}
              <Card hover className="border-orange-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Weekly Challenges</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-orange-400" />
                    <span>Win 20 battles: 50 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-orange-400" />
                    <span>Climb 100 ELO: 75 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-orange-400" />
                    <span>Creative skills: 150 $BATTLE</span>
                  </p>
                  <p className="text-sm text-accent-gold mt-3 font-semibold">
                    300-500 $BATTLE/week potential
                  </p>
                </div>
              </Card>

              {/* Achievements */}
              <Card hover className="border-yellow-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4">
                  <Star className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Achievements</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>100 Wins: 250 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>Diamond Rank: 1,000 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span>Immortal: 3,000 $BATTLE</span>
                  </p>
                  <p className="text-xs text-text-muted mt-3">
                    One-time milestone bonuses
                  </p>
                </div>
              </Card>

              {/* Creator Rewards */}
              <Card hover className="border-pink-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center mb-4">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Creator Economy</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <Coins className="w-4 h-4 text-pink-400" />
                    <span>Character sold: 5% royalty</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Coins className="w-4 h-4 text-pink-400" />
                    <span>Skill used: 2 $BATTLE each</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Coins className="w-4 h-4 text-pink-400" />
                    <span>Top 10 monthly: 500-2,000</span>
                  </p>
                  <p className="text-xs text-text-muted mt-3">
                    Passive income stream
                  </p>
                </div>
              </Card>

              {/* Staking */}
              <Card hover className="border-indigo-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4">
                  <Lock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Staking Rewards</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-indigo-400" />
                    <span>30-day: 8% APY</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-indigo-400" />
                    <span>90-day: 15% APY</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-indigo-400" />
                    <span>365-day: 40% APY</span>
                  </p>
                  <p className="text-xs text-text-muted mt-3">
                    Auto-compounding rewards
                  </p>
                </div>
              </Card>

              {/* Referrals */}
              <Card hover className="border-teal-500/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-4">
                  <Gift className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Referral Program</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-teal-400" />
                    <span>Friend joins: 20 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-teal-400" />
                    <span>First battle: +30 $BATTLE</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Gift className="w-4 h-4 text-teal-400" />
                    <span>Reach Silver: +50 $BATTLE</span>
                  </p>
                  <p className="text-xs text-text-muted mt-3">
                    Unlimited referrals
                  </p>
                </div>
              </Card>

              {/* Weekly Top-Up */}
              <Card hover className="border-red-500/20 bg-red-500/5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center mb-4">
                  <ShoppingCart className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Limited Purchase</h3>
                <div className="space-y-2 text-text-secondary">
                  <p className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-red-400" />
                    <span>Max: 100 $BATTLE/week</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-red-400" />
                    <span>Premium pricing (+25-30%)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-red-400" />
                    <span>Starter pack: 200 for $19.99</span>
                  </p>
                  <p className="text-xs text-red-400 mt-3 font-semibold">
                    Convenience only - earning is better!
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Earning Scenarios */}
        <section className="py-20 bg-bg-darker">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-center text-gradient">
              Real Player Scenarios
            </h2>
            <p className="text-xl text-text-secondary text-center mb-12 max-w-3xl mx-auto">
              Comparing different play styles and earning potential
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {/* F2P Grinder */}
              <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/30">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">🎮</div>
                  <h3 className="text-2xl font-bold text-white mb-1">&quot;The Grinder&quot;</h3>
                  <p className="text-text-muted">Pure F2P Player</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Daily playtime:</span>
                    <span className="text-white font-bold">1.5 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Daily earnings:</span>
                    <span className="text-green-400 font-bold">65 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Weekly earnings:</span>
                    <span className="text-green-400 font-bold">805 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Monthly earnings:</span>
                    <span className="text-green-400 font-bold text-lg">3,350 $BATTLE</span>
                  </div>
                  <div className="border-t border-green-500/20 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-text-secondary">Total spent:</span>
                      <span className="text-white font-bold">$0</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-text-secondary">Value/hour:</span>
                      <span className="text-accent-gold font-bold">~$67/hr</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Casual Player */}
              <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border-blue-500/30">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">🎯</div>
                  <h3 className="text-2xl font-bold text-white mb-1">&quot;The Casual&quot;</h3>
                  <p className="text-text-muted">Occasional Player</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Weekly playtime:</span>
                    <span className="text-white font-bold">4 hours</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Weekly earnings:</span>
                    <span className="text-blue-400 font-bold">150 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Weekly purchase:</span>
                    <span className="text-blue-400 font-bold">100 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Monthly total:</span>
                    <span className="text-blue-400 font-bold text-lg">1,000 $BATTLE</span>
                  </div>
                  <div className="border-t border-blue-500/20 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-text-secondary">Total spent:</span>
                      <span className="text-white font-bold">~$80/mo</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-text-secondary">3-month result:</span>
                      <span className="text-text-secondary font-bold">3,000 total</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Creator */}
              <Card className="bg-gradient-to-br from-pink-500/10 to-rose-500/5 border-pink-500/30">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">🎨</div>
                  <h3 className="text-2xl font-bold text-white mb-1">&quot;The Creator&quot;</h3>
                  <p className="text-text-muted">Artist & Designer</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Focus area:</span>
                    <span className="text-white font-bold">Design</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Passive earnings:</span>
                    <span className="text-pink-400 font-bold">8,000 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Characters made:</span>
                    <span className="text-pink-400 font-bold">150+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Time invested:</span>
                    <span className="text-pink-400 font-bold text-lg">60 hours</span>
                  </div>
                  <div className="border-t border-pink-500/20 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-text-secondary">Total spent:</span>
                      <span className="text-white font-bold">$0</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-text-secondary">Ranking:</span>
                      <span className="text-accent-gold font-bold">Top 10</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <Card className="inline-block bg-gradient-to-r from-primary-purple/20 to-accent-pink/20 border-primary-purple/30">
                <p className="text-lg text-white font-semibold mb-2">
                  💡 Key Insight
                </p>
                <p className="text-text-secondary max-w-2xl">
                  After 3 months, the F2P grinder has <span className="text-green-400 font-bold">10,000+ $BATTLE</span> while 
                  the paying casual has only <span className="text-blue-400 font-bold">3,000 $BATTLE</span> despite spending <span className="text-red-400 font-bold">$240</span>. 
                  <span className="text-accent-gold font-bold"> Playing beats paying!</span>
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Spending Sinks */}
        <section className="py-20 bg-bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-center text-gradient">
              How to Spend $BATTLE
            </h2>
            <p className="text-xl text-text-secondary text-center mb-12 max-w-3xl mx-auto">
              Strategic spending options to enhance your gameplay
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Character & Skills */}
              <Card>
                <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-3">
                  <Users className="w-7 h-7 text-primary-purple" />
                  Character & Skills
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">3rd Character Slot</span>
                    <span className="text-accent-gold font-bold">100 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">4th Character Slot</span>
                    <span className="text-accent-gold font-bold">250 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">AI Skill Upgrade</span>
                    <span className="text-accent-gold font-bold">10 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">Manual Upgrade</span>
                    <span className="text-accent-gold font-bold">50 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Skill Fusion</span>
                    <span className="text-accent-gold font-bold">100 $BATTLE</span>
                  </div>
                </div>
              </Card>

              {/* Battle & Features */}
              <Card>
                <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-3">
                  <Trophy className="w-7 h-7 text-accent-pink" />
                  Battles & Features
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">Tournament Entry</span>
                    <span className="text-accent-gold font-bold">20-100 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">Voice Narration (1)</span>
                    <span className="text-accent-gold font-bold">5 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">Voice Pack (10)</span>
                    <span className="text-accent-gold font-bold">40 $BATTLE</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-text-muted/20">
                    <span className="text-text-secondary">Ranked Battles</span>
                    <span className="text-green-400 font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Casual Battles</span>
                    <span className="text-green-400 font-bold">FREE</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Token Distribution */}
        <section className="py-20 bg-bg-darker">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-center text-gradient">
              Token Distribution
            </h2>
            <p className="text-xl text-text-secondary text-center mb-12 max-w-3xl mx-auto">
              1 Billion $BATTLE allocated fairly across ecosystem
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <Card className="border-green-500/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">Player Rewards</h3>
                  <span className="text-3xl font-black text-green-400">45%</span>
                </div>
                <p className="text-text-secondary text-sm mb-2">450M tokens over 5 years</p>
                <div className="text-xs text-text-muted space-y-1">
                  <p>• Battle rewards: 200M</p>
                  <p>• Quests: 100M</p>
                  <p>• Tournaments: 80M</p>
                  <p>• Achievements: 40M</p>
                  <p>• Creator rewards: 30M</p>
                </div>
              </Card>

              <Card className="border-blue-500/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">Liquidity & Treasury</h3>
                  <span className="text-3xl font-black text-blue-400">20%</span>
                </div>
                <p className="text-text-secondary text-sm mb-2">200M tokens</p>
                <div className="text-xs text-text-muted space-y-1">
                  <p>• DEX liquidity: 100M</p>
                  <p>• Staking rewards: 60M</p>
                  <p>• Emergency reserve: 40M</p>
                </div>
              </Card>

              <Card className="border-purple-500/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">Team & Development</h3>
                  <span className="text-3xl font-black text-purple-400">15%</span>
                </div>
                <p className="text-text-secondary text-sm mb-2">150M tokens</p>
                <div className="text-xs text-text-muted space-y-1">
                  <p>• Core team: 100M</p>
                  <p>• 4-year vest, 1-year cliff</p>
                  <p>• Advisors: 50M (2-year vest)</p>
                </div>
              </Card>

              <Card className="border-orange-500/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">Marketing</h3>
                  <span className="text-3xl font-black text-orange-400">10%</span>
                </div>
                <p className="text-text-secondary text-sm mb-2">100M tokens</p>
                <div className="text-xs text-text-muted space-y-1">
                  <p>• Influencer campaigns: 40M</p>
                  <p>• Guild partnerships: 30M</p>
                  <p>• Event sponsorships: 30M</p>
                </div>
              </Card>

              <Card className="border-pink-500/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">Community Grants</h3>
                  <span className="text-3xl font-black text-pink-400">5%</span>
                </div>
                <p className="text-text-secondary text-sm mb-2">50M tokens</p>
                <div className="text-xs text-text-muted space-y-1">
                  <p>• Creator grants: 25M</p>
                  <p>• Tournament hosting: 15M</p>
                  <p>• Community proposals: 10M</p>
                </div>
              </Card>

              <Card className="border-yellow-500/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">Early Adopters</h3>
                  <span className="text-3xl font-black text-yellow-400">3%</span>
                </div>
                <p className="text-text-secondary text-sm mb-2">30M tokens</p>
                <div className="text-xs text-text-muted space-y-1">
                  <p>• Beta testers: 15M</p>
                  <p>• First 10K users: 10M</p>
                  <p>• Launch promotions: 5M</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Deflationary Mechanisms */}
        <section className="py-20 bg-bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-center text-gradient">
              Deflationary Design
            </h2>
            <p className="text-xl text-text-secondary text-center mb-12 max-w-3xl mx-auto">
              Multiple burn mechanisms reduce supply over time
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/5 border-red-500/30">
                <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-3">
                  <Flame className="w-7 h-7 text-red-400" />
                  Token Burns
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Character slot purchases</span>
                    <span className="text-red-400 font-bold">50% burned</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Skill slot purchases</span>
                    <span className="text-red-400 font-bold">50% burned</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Tournament entry fees</span>
                    <span className="text-red-400 font-bold">25% burned</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Marketplace fees</span>
                    <span className="text-red-400 font-bold">30% burned</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Cosmetic purchases</span>
                    <span className="text-red-400 font-bold">20% burned</span>
                  </div>
                  <div className="pt-3 border-t border-red-500/20 mt-3">
                    <p className="text-accent-gold font-semibold">
                      Estimated: 5-15% annual burn rate
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border-indigo-500/30">
                <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-3">
                  <Lock className="w-7 h-7 text-indigo-400" />
                  Supply Lock-Up
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">30-day staking</span>
                    <span className="text-indigo-400 font-bold">8% APY</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">90-day staking</span>
                    <span className="text-indigo-400 font-bold">15% APY</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">180-day staking</span>
                    <span className="text-indigo-400 font-bold">25% APY</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">365-day staking</span>
                    <span className="text-indigo-400 font-bold">40% APY</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-text-secondary">Early withdrawal penalty</span>
                    <span className="text-red-400 font-bold">10%</span>
                  </div>
                  <div className="pt-3 border-t border-indigo-500/20 mt-3">
                    <p className="text-accent-gold font-semibold">
                      Expected: 30-40% supply staked
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Economic Principles */}
        <section className="py-20 bg-gradient-to-br from-primary-purple via-accent-pink to-primary-blue relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-black mb-12 text-white">
              The 10 Commandments of $BATTLE
            </h2>

            <div className="grid md:grid-cols-2 gap-4 text-left">
              {[
                'Earning ALWAYS beats buying in long-term value',
                'No exclusive items locked behind purchases',
                'Skill determines success, not wallet size',
                'Grinders are celebrated, buyers are accommodated',
                'Transparency in all tokenomics decisions',
                'Community votes on major economic changes',
                'F2P path must remain genuinely competitive',
                'Deflationary by design through burns and locks',
                'Earning is fun, not a chore',
                'Long-term sustainability over short-term profit',
              ].map((principle, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-white/20">
                  <span className="text-2xl font-black text-accent-gold">{index + 1}</span>
                  <p className="text-white font-medium">{principle}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
              <p className="text-2xl font-bold text-white mb-4">
                💎 The Bottom Line
              </p>
              <p className="text-xl text-white/90 italic">
                &quot;In the Infinite Imagination Battle Arena, your time and creativity are worth more than your money. We reward players, not payers.&quot;
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}

