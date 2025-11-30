'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, Target, Leaf, TreePine, Star, Award, Flame, Medal, Gift, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { currentUser, citizenRankings, challenges } from '@/lib/mock-data';

const achievementIcons: { [key: string]: { icon: typeof Star; color: string; label: string } } = {
  eco_warrior: { icon: Award, color: 'text-yellow-400', label: '에코 워리어' },
  eco_starter: { icon: Leaf, color: 'text-emerald-400', label: '에코 스타터' },
  first_month: { icon: Medal, color: 'text-blue-400', label: '첫 달 달성' },
  streak_7: { icon: Flame, color: 'text-orange-400', label: '7일 연속' },
  streak_14: { icon: Flame, color: 'text-orange-500', label: '14일 연속' },
  streak_30: { icon: Trophy, color: 'text-purple-400', label: '30일 연속' },
};

function AnimatedNumber({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const start = 0;
    const end = value;
    const startTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(start + (end - start) * easeOutQuart);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [value]);

  return <span>{decimals > 0 ? displayValue.toFixed(decimals) : Math.floor(displayValue).toLocaleString()}{suffix}</span>;
}

function CircularProgress({ value, max, size = 120 }: { value: number; max: number; size?: number }) {
  const percentage = (value / max) * 100;
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={8}
          className="text-muted/20"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth={8}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          strokeDasharray={circumference}
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold">{percentage.toFixed(0)}%</span>
        <span className="text-xs text-muted-foreground">달성률</span>
      </div>
    </div>
  );
}

export default function CitizenPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              시민 참여 앱
            </h1>
            <p className="text-muted-foreground mt-1">
              탄소저감 파트너 - 에너지 절약으로 함께 만드는 탄소중립
            </p>
          </div>
          <Badge variant="outline" className="text-violet-400 border-violet-400/50 px-4 py-2">
            <Trophy className="w-4 h-4 mr-2" />
            전국 {currentUser.rank}위
          </Badge>
        </motion.div>

        {/* User Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 border-violet-500/20">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold">{currentUser.name}</h2>
                  <p className="text-muted-foreground">{currentUser.region}</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-3">
                    {currentUser.achievements.map((achievement) => {
                      const ach = achievementIcons[achievement];
                      if (!ach) return null;
                      const Icon = ach.icon;
                      return (
                        <Badge key={achievement} variant="secondary" className="gap-1">
                          <Icon className={`w-3 h-3 ${ach.color}`} />
                          {ach.label}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <CircularProgress value={currentUser.carbonSaved} max={currentUser.monthlyGoal} />
                  <div className="text-center">
                    <div className="text-4xl font-bold text-violet-400">
                      <AnimatedNumber value={currentUser.points} />
                    </div>
                    <div className="text-sm text-muted-foreground">포인트</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: '탄소 절감량', value: currentUser.carbonSaved, unit: 'kg', icon: Leaf, color: 'text-emerald-400' },
            { title: '나무 환산', value: currentUser.treesEquivalent, unit: '그루', icon: TreePine, color: 'text-green-400' },
            { title: '월간 목표', value: currentUser.monthlyGoal, unit: 'kg', icon: Target, color: 'text-blue-400' },
            { title: '전국 순위', value: currentUser.rank, unit: '위', icon: Trophy, color: 'text-yellow-400' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card>
                  <CardContent className="pt-6">
                    <Icon className={`w-8 h-8 ${stat.color} mb-2`} />
                    <div className="text-2xl font-bold">
                      <AnimatedNumber value={stat.value} decimals={stat.unit === 'kg' ? 1 : 0} />
                      <span className="text-sm text-muted-foreground ml-1">{stat.unit}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <Tabs defaultValue="challenges" className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="challenges">챌린지</TabsTrigger>
            <TabsTrigger value="ranking">랭킹</TabsTrigger>
          </TabsList>

          {/* Challenges Tab */}
          <TabsContent value="challenges">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {challenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:border-violet-500/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <Badge variant="secondary" className="bg-violet-500/20 text-violet-400">
                          D-{challenge.daysLeft}
                        </Badge>
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Gift className="w-4 h-4" />
                          <span className="font-bold">{challenge.reward}</span>
                          <span className="text-xs">P</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg mt-2">{challenge.title}</CardTitle>
                      <CardDescription>{challenge.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">진행률</span>
                          <span className="font-medium">{challenge.progress}%</span>
                        </div>
                        <Progress value={challenge.progress} className="h-2" />
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{challenge.participants.toLocaleString()}명 참여</span>
                          <Button size="sm" variant="ghost" className="text-violet-400 hover:text-violet-300">
                            참여하기 <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* Ranking Tab */}
          <TabsContent value="ranking">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    전국 탄소저감 랭킹
                  </CardTitle>
                  <CardDescription>이번 달 탄소 절감량 기준</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {citizenRankings.map((citizen, index) => {
                      const isCurrentUser = citizen.id === 'current' || citizen.name === currentUser.name;
                      const rankColor = index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-300' : index === 2 ? 'text-amber-600' : 'text-muted-foreground';

                      return (
                        <motion.div
                          key={citizen.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`flex items-center gap-4 p-3 rounded-lg ${
                            isCurrentUser ? 'bg-violet-500/10 border border-violet-500/30' : 'hover:bg-muted/50'
                          }`}
                        >
                          <div className={`w-8 text-center font-bold ${rankColor}`}>
                            {index < 3 ? (
                              <Trophy className={`w-6 h-6 mx-auto ${rankColor}`} />
                            ) : (
                              citizen.rank
                            )}
                          </div>
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold">
                            {citizen.name.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{citizen.name}</div>
                            <div className="text-sm text-muted-foreground">{citizen.region}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-emerald-400">
                              {citizen.carbonSaved.toFixed(1)} kg
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {citizen.points.toLocaleString()} P
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Point Usage Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-violet-400" />
                포인트 사용처
              </CardTitle>
              <CardDescription>적립한 포인트를 다양하게 활용하세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: '지역화폐 전환', description: '1P = 1원으로 지역화폐 전환', color: 'from-blue-500 to-cyan-500' },
                  { title: '환경단체 기부', description: '포인트로 나무 심기 기부', color: 'from-emerald-500 to-green-500' },
                  { title: '공과금 할인', description: '전기/가스 요금 할인 적용', color: 'from-violet-500 to-purple-500' },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={`p-4 rounded-lg bg-gradient-to-br ${item.color} bg-opacity-10 border border-white/10`}
                  >
                    <h3 className="font-bold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
