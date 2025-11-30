'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, Zap, Target, Gauge, ArrowRight, CheckCircle2, Sparkles, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { demandForecast, currentMix, recommendedMix, aiAccuracy, savingsStats } from '@/lib/mock-data';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
  ComposedChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

const mixColors = {
  coal: '#6b7280',
  lng: '#3b82f6',
  renewable: '#10b981',
  nuclear: '#8b5cf6',
};

const mixLabels = {
  coal: '석탄',
  lng: 'LNG',
  renewable: '재생에너지',
  nuclear: '원자력',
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

function MixPieChart({ data, title }: { data: typeof currentMix; title: string }) {
  const pieData = Object.entries(data).map(([key, value]) => ({
    name: mixLabels[key as keyof typeof mixLabels],
    value,
    color: mixColors[key as keyof typeof mixColors],
  }));

  return (
    <div>
      <h3 className="text-center font-medium mb-2">{title}</h3>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #333',
                borderRadius: '8px',
              }}
              formatter={(value: number) => [`${value}%`, '']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {pieData.map((item) => (
          <div key={item.name} className="flex items-center gap-1 text-xs">
            <div className="w-2 h-2 rounded" style={{ backgroundColor: item.color }} />
            <span className="text-muted-foreground">{item.name} {item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AIOptimizationPage() {
  const [isOptimizing, setIsOptimizing] = useState(false);

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => setIsOptimizing(false), 3000);
  };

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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              AI 최적화 시뮬레이션
            </h1>
            <p className="text-muted-foreground mt-1">
              강화학습 기반 발전 효율 최적화 및 수요 예측
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-emerald-400 border-emerald-400/50">
              <Sparkles className="w-4 h-4 mr-2" />
              AI 정확도 {aiAccuracy.overall}%
            </Badge>
            <Button
              onClick={handleOptimize}
              disabled={isOptimizing}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
            >
              {isOptimizing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  최적화 중...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  AI 최적화 실행
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* AI Accuracy Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: '전체 정확도', value: aiAccuracy.overall, unit: '%', color: 'from-blue-500 to-indigo-500' },
            { title: '피크타임 정확도', value: aiAccuracy.peakHours, unit: '%', color: 'from-orange-500 to-red-500' },
            { title: '비피크 정확도', value: aiAccuracy.offPeakHours, unit: '%', color: 'from-emerald-500 to-cyan-500' },
            { title: 'MAPE', value: aiAccuracy.mape, unit: '%', color: 'from-violet-500 to-purple-500' },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-2xl font-bold">
                    <AnimatedNumber value={stat.value} decimals={1} suffix={stat.unit} />
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Demand Forecast Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                24시간 전력 수요 예측
              </CardTitle>
              <CardDescription>AI 예측값 vs 실제 수요 비교</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={demandForecast}>
                    <defs>
                      <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis
                      dataKey="hour"
                      stroke="#888"
                      fontSize={12}
                      tickFormatter={(value) => `${value}시`}
                    />
                    <YAxis
                      stroke="#888"
                      fontSize={12}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}GW`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1a1a1a',
                        border: '1px solid #333',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`${value.toLocaleString()} MW`, '']}
                      labelFormatter={(label) => `${label}시`}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="predictedDemand"
                      fill="url(#predictedGradient)"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="AI 예측"
                    />
                    <Line
                      type="monotone"
                      dataKey="actualDemand"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ fill: '#10b981', strokeWidth: 2 }}
                      name="실제 수요"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Energy Mix Optimization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                발전 믹스 최적화 추천
              </CardTitle>
              <CardDescription>AI가 추천하는 최적 발전 믹스</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <MixPieChart data={currentMix} title="현재 발전 믹스" />

                <div className="flex flex-col items-center gap-4">
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <ArrowRight className="w-12 h-12 text-blue-400" />
                  </motion.div>
                  <div className="text-center">
                    <Badge variant="outline" className="text-blue-400 border-blue-400/50 mb-2">
                      <Brain className="w-3 h-3 mr-1" />
                      AI 추천
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      탄소배출 <span className="text-emerald-400 font-bold">15%</span> 감소
                    </p>
                    <p className="text-sm text-muted-foreground">
                      효율 <span className="text-emerald-400 font-bold">8%</span> 향상
                    </p>
                  </div>
                </div>

                <MixPieChart data={recommendedMix} title="추천 발전 믹스" />
              </div>

              {/* Mix Comparison Table */}
              <div className="mt-8 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4">에너지원</th>
                      <th className="text-center py-3 px-4">현재</th>
                      <th className="text-center py-3 px-4">추천</th>
                      <th className="text-center py-3 px-4">변화</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(currentMix).map(([key, value]) => {
                      const recommended = recommendedMix[key as keyof typeof recommendedMix];
                      const change = recommended - value;
                      return (
                        <tr key={key} className="border-b border-border/50">
                          <td className="py-3 px-4 flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded"
                              style={{ backgroundColor: mixColors[key as keyof typeof mixColors] }}
                            />
                            {mixLabels[key as keyof typeof mixLabels]}
                          </td>
                          <td className="text-center py-3 px-4">{value}%</td>
                          <td className="text-center py-3 px-4">{recommended}%</td>
                          <td className={`text-center py-3 px-4 font-medium ${
                            change > 0 ? 'text-emerald-400' : change < 0 ? 'text-orange-400' : 'text-muted-foreground'
                          }`}>
                            {change > 0 ? '+' : ''}{change}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Expected Savings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border-blue-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                AI 최적화 기대 효과
              </CardTitle>
              <CardDescription>최적화 적용 시 예상 절감 효과</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  {
                    title: '발전 효율 향상',
                    value: savingsStats.efficiencyImprovement,
                    unit: '%',
                    icon: Gauge,
                    description: 'AI 최적화로 효율 개선',
                  },
                  {
                    title: '탄소배출 절감',
                    value: savingsStats.dailyCarbonReduction,
                    unit: '톤/일',
                    icon: BarChart3,
                    description: '일일 탄소 절감량',
                  },
                  {
                    title: '비용 절감',
                    value: savingsStats.monthlyCostSaving / 100000000,
                    unit: '억원/월',
                    icon: Zap,
                    description: '월간 운영비 절감',
                  },
                  {
                    title: '나무 환산',
                    value: savingsStats.annualTreeEquivalent,
                    unit: '그루/년',
                    icon: CheckCircle2,
                    description: '연간 나무 심기 효과',
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="text-center p-4 rounded-lg bg-background/50"
                    >
                      <Icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                      <div className="text-3xl font-bold">
                        <AnimatedNumber value={item.value} decimals={item.unit === '%' ? 1 : 0} />
                        <span className="text-sm text-muted-foreground ml-1">{item.unit}</span>
                      </div>
                      <p className="font-medium mt-1">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>적용 AI 기술</CardTitle>
              <CardDescription>발전소 최적화에 활용되는 핵심 AI 기술</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: '강화학습 (DQN/PPO)',
                    description: '발전 설비 운영 최적화를 위한 심층 강화학습 알고리즘',
                    features: ['실시간 의사결정', '다변수 환경 대응', '지속적 학습'],
                  },
                  {
                    title: 'LSTM 시계열 예측',
                    description: '전력 수요 패턴 학습 및 정확한 수요 예측',
                    features: ['시간대별 예측', '계절 패턴 학습', '95% 이상 정확도'],
                  },
                  {
                    title: '최적화 엔진',
                    description: '탄소배출 최소화를 위한 발전 믹스 최적화',
                    features: ['다목적 최적화', '제약조건 처리', '실시간 추천'],
                  },
                ].map((tech, index) => (
                  <div
                    key={tech.title}
                    className="p-4 rounded-lg border border-border hover:border-blue-500/50 transition-colors"
                  >
                    <h3 className="font-bold mb-2 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-blue-400" />
                      {tech.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{tech.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {tech.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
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
