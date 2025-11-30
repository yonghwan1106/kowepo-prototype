'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingDown, Target, Factory, Leaf, TreePine, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { hourlyEmissions, nationalPlants, savingsStats } from '@/lib/mock-data';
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
  ReferenceLine,
} from 'recharts';

const emissionSources = [
  { name: '석탄', value: 45, color: '#6b7280' },
  { name: 'LNG', value: 30, color: '#3b82f6' },
  { name: '기타', value: 25, color: '#8b5cf6' },
];

const monthlyTrend = [
  { month: '1월', emission: 12500, target: 12000 },
  { month: '2월', emission: 11800, target: 12000 },
  { month: '3월', emission: 11200, target: 11500 },
  { month: '4월', emission: 10800, target: 11500 },
  { month: '5월', emission: 10500, target: 11000 },
  { month: '6월', emission: 10200, target: 11000 },
  { month: '7월', emission: 11500, target: 10500 },
  { month: '8월', emission: 12000, target: 10500 },
  { month: '9월', emission: 10800, target: 10000 },
  { month: '10월', emission: 9800, target: 10000 },
  { month: '11월', emission: 9500, target: 9500 },
  { month: '12월', emission: 9200, target: 9500 },
];

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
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
      setDisplayValue(Math.floor(start + (end - start) * easeOutQuart));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [value]);

  return <span>{displayValue.toLocaleString()}{suffix}</span>;
}

export default function CarbonPage() {
  const currentEmission = hourlyEmissions[new Date().getHours()]?.emission || 450;
  const targetEmission = 400;
  const achievementRate = ((targetEmission / currentEmission) * 100).toFixed(1);
  const isOverTarget = currentEmission > targetEmission;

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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              탄소배출 모니터링
            </h1>
            <p className="text-muted-foreground mt-1">
              실시간 탄소배출량 추적 및 목표 달성 현황
            </p>
          </div>
          <Badge
            variant="outline"
            className={isOverTarget ? "text-orange-400 border-orange-400/50" : "text-emerald-400 border-emerald-400/50"}
          >
            {isOverTarget ? (
              <AlertTriangle className="w-4 h-4 mr-2" />
            ) : (
              <CheckCircle className="w-4 h-4 mr-2" />
            )}
            목표 대비 {achievementRate}%
          </Badge>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: '현재 탄소배출량',
              value: currentEmission,
              unit: '톤/h',
              icon: Leaf,
              color: 'from-orange-500 to-red-500',
              change: isOverTarget ? '+12%' : '-8%',
              isNegative: isOverTarget,
            },
            {
              title: '일일 절감량',
              value: savingsStats.dailyCarbonReduction,
              unit: '톤',
              icon: TrendingDown,
              color: 'from-emerald-500 to-cyan-500',
              change: '-15%',
              isNegative: false,
            },
            {
              title: '목표 배출량',
              value: targetEmission,
              unit: '톤/h',
              icon: Target,
              color: 'from-blue-500 to-indigo-500',
            },
            {
              title: '나무 환산',
              value: savingsStats.annualTreeEquivalent,
              unit: '그루/년',
              icon: TreePine,
              color: 'from-green-500 to-emerald-500',
            },
          ].map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      {metric.change && (
                        <Badge variant={metric.isNegative ? "destructive" : "secondary"} className="text-xs">
                          {metric.change}
                        </Badge>
                      )}
                    </div>
                    <div className="mt-4">
                      <div className="text-2xl font-bold">
                        <AnimatedNumber value={metric.value} />
                        <span className="text-sm text-muted-foreground ml-1">{metric.unit}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{metric.title}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 24h Emission Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-orange-400" />
                  24시간 탄소배출 현황
                </CardTitle>
                <CardDescription>시간대별 배출량 및 목표선</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={hourlyEmissions}>
                      <defs>
                        <linearGradient id="carbonGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="hour" stroke="#888" fontSize={11} />
                      <YAxis stroke="#888" fontSize={12} domain={[300, 550]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a1a',
                          border: '1px solid #333',
                          borderRadius: '8px',
                        }}
                        formatter={(value: number, name: string) => [
                          `${value} 톤/h`,
                          name === 'emission' ? '실제 배출' : '목표'
                        ]}
                      />
                      <ReferenceLine y={400} stroke="#10b981" strokeDasharray="5 5" />
                      <Area
                        type="monotone"
                        dataKey="emission"
                        fill="url(#carbonGradient)"
                        stroke="#f97316"
                        strokeWidth={2}
                        name="emission"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Emission Sources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Factory className="w-5 h-5 text-blue-400" />
                  연료별 탄소배출 비율
                </CardTitle>
                <CardDescription>발전 연료 타입별 기여도</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={emissionSources}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, value }) => `${name} ${value}%`}
                      >
                        {emissionSources.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a1a',
                          border: '1px solid #333',
                          borderRadius: '8px',
                        }}
                        formatter={(value: number) => [`${value}%`, '비율']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-2">
                  {emissionSources.map((source) => (
                    <div key={source.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: source.color }} />
                      <span className="text-sm text-muted-foreground">{source.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Monthly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-emerald-400" />
                월별 탄소배출 추이
              </CardTitle>
              <CardDescription>2024년 월별 탄소배출량 및 목표 달성 현황</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#888" fontSize={12} />
                    <YAxis stroke="#888" fontSize={12} domain={[8000, 13000]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1a1a1a',
                        border: '1px solid #333',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`${value.toLocaleString()} 톤`, '']}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="emission"
                      stroke="#f97316"
                      strokeWidth={2}
                      dot={{ fill: '#f97316', strokeWidth: 2 }}
                      name="실제 배출량"
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#10b981"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: '#10b981', strokeWidth: 2 }}
                      name="목표"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Plant Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>발전소별 탄소배출 현황</CardTitle>
              <CardDescription>전국 주요 발전소 탄소배출량 비교</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nationalPlants.map((plant, index) => {
                  const emissionRate = (plant.emission / plant.capacity * 100);
                  return (
                    <div key={plant.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{plant.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {plant.emission.toLocaleString()} 톤/일
                        </span>
                      </div>
                      <div className="relative">
                        <Progress value={emissionRate} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>효율: {(100 - emissionRate).toFixed(1)}%</span>
                          <span>출력: {plant.output.toLocaleString()} MW</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
