'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Thermometer, Gauge, Zap, Factory, Leaf, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { powerPlantData, hourlyEmissions, nationalPlants } from '@/lib/mock-data';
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
  BarChart,
  Bar,
  Legend,
  ReferenceLine,
} from 'recharts';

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

function PowerGauge({ current, max }: { current: number; max: number }) {
  const percentage = (current / max) * 100;
  const radius = 80;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference * 0.75;

  return (
    <div className="relative flex items-center justify-center">
      <svg width="200" height="180" className="transform -rotate-90">
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted/20"
          strokeDasharray={circumference * 0.75}
          strokeLinecap="round"
        />
        <motion.circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference * 0.75}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference * 0.75 }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center transform rotate-0">
        <div className="text-4xl font-bold">
          <AnimatedNumber value={current} />
        </div>
        <div className="text-sm text-muted-foreground">/ {max} MW</div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const statusColor = {
    running: 'bg-emerald-500',
    standby: 'bg-yellow-500',
    maintenance: 'bg-red-500',
  };

  const statusText = {
    running: '정상 가동',
    standby: '대기 중',
    maintenance: '점검 중',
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
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              디지털 트윈 대시보드
            </h1>
            <p className="text-muted-foreground mt-1">
              {powerPlantData.name} 실시간 모니터링
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-emerald-400 border-emerald-400/50">
              <span className={`w-2 h-2 rounded-full ${statusColor[powerPlantData.status]} mr-2 animate-pulse`} />
              {statusText[powerPlantData.status]}
            </Badge>
            <div className="text-sm text-muted-foreground">
              {currentTime.toLocaleString('ko-KR')}
            </div>
          </div>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Power Gauge Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-400" />
                  현재 발전량
                </CardTitle>
                <CardDescription>실시간 전력 생산량</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <PowerGauge current={powerPlantData.currentOutput} max={powerPlantData.maxCapacity} />
              </CardContent>
            </Card>
          </motion.div>

          {/* Real-time Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Factory className="w-5 h-5 text-cyan-400" />
                  설비 상태
                </CardTitle>
                <CardDescription>주요 운영 지표</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20">
                    <div className="flex items-center gap-2 text-emerald-400 mb-2">
                      <Gauge className="w-4 h-4" />
                      <span className="text-sm">효율</span>
                    </div>
                    <div className="text-2xl font-bold">
                      <AnimatedNumber value={powerPlantData.efficiency} suffix="%" />
                    </div>
                    <Progress value={powerPlantData.efficiency} className="mt-2 h-1" />
                  </div>

                  <div className="p-4 rounded-lg bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20">
                    <div className="flex items-center gap-2 text-orange-400 mb-2">
                      <Leaf className="w-4 h-4" />
                      <span className="text-sm">탄소배출</span>
                    </div>
                    <div className="text-2xl font-bold">
                      <AnimatedNumber value={powerPlantData.carbonEmission} />
                      <span className="text-sm text-muted-foreground ml-1">톤/h</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20">
                    <div className="flex items-center gap-2 text-red-400 mb-2">
                      <Thermometer className="w-4 h-4" />
                      <span className="text-sm">온도</span>
                    </div>
                    <div className="text-2xl font-bold">
                      <AnimatedNumber value={powerPlantData.temperature} suffix="°C" />
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20">
                    <div className="flex items-center gap-2 text-blue-400 mb-2">
                      <Activity className="w-4 h-4" />
                      <span className="text-sm">터빈 RPM</span>
                    </div>
                    <div className="text-2xl font-bold">
                      <AnimatedNumber value={powerPlantData.turbineRPM} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-lg bg-card border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Factory className="w-5 h-5 text-muted-foreground" />
                      <span>연료 타입</span>
                    </div>
                    <Badge variant="secondary" className="text-lg px-4 py-1">
                      {powerPlantData.fuelType}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hourly Emissions Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-orange-400" />
                  24시간 탄소배출 추이
                </CardTitle>
                <CardDescription>시간대별 탄소배출량 및 목표</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={hourlyEmissions}>
                      <defs>
                        <linearGradient id="emissionGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="hour" stroke="#888" fontSize={12} />
                      <YAxis stroke="#888" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a1a',
                          border: '1px solid #333',
                          borderRadius: '8px',
                        }}
                      />
                      <ReferenceLine y={400} stroke="#10b981" strokeDasharray="5 5" label={{ value: '목표', fill: '#10b981', fontSize: 12 }} />
                      <Area
                        type="monotone"
                        dataKey="emission"
                        stroke="#f97316"
                        fill="url(#emissionGradient)"
                        strokeWidth={2}
                        name="탄소배출량"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-orange-500" />
                    <span className="text-muted-foreground">실제 배출량</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-0.5 bg-emerald-500" />
                    <span className="text-muted-foreground">목표 (400톤/h)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* National Plants Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Factory className="w-5 h-5 text-cyan-400" />
                  전국 발전소 현황
                </CardTitle>
                <CardDescription>주요 발전소 가동률 비교</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={nationalPlants} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis type="number" stroke="#888" fontSize={12} />
                      <YAxis dataKey="name" type="category" stroke="#888" fontSize={11} width={80} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1a1a1a',
                          border: '1px solid #333',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend />
                      <Bar dataKey="output" name="현재 출력 (MW)" fill="#10b981" radius={[0, 4, 4, 0]} />
                      <Bar dataKey="capacity" name="최대 용량 (MW)" fill="#333" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Status Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>시스템 상태</CardTitle>
              <CardDescription>발전소 주요 시스템 모니터링</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: '보일러 시스템', status: 'normal' },
                  { name: '터빈 시스템', status: 'normal' },
                  { name: '발전기', status: 'normal' },
                  { name: '냉각 시스템', status: 'warning' },
                  { name: '연료 공급', status: 'normal' },
                  { name: '배기 시스템', status: 'normal' },
                  { name: '제어 시스템', status: 'normal' },
                  { name: '전력 송출', status: 'normal' },
                ].map((system) => (
                  <div
                    key={system.name}
                    className={`p-3 rounded-lg border flex items-center gap-3 ${
                      system.status === 'normal'
                        ? 'border-emerald-500/20 bg-emerald-500/5'
                        : 'border-yellow-500/20 bg-yellow-500/5'
                    }`}
                  >
                    {system.status === 'normal' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-400" />
                    )}
                    <span className="text-sm">{system.name}</span>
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
