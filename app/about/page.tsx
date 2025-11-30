'use client';

import { motion } from 'framer-motion';
import { Info, Target, Users, Brain, Leaf, Globe, CheckCircle2, ArrowRight, Building2, Lightbulb, TrendingUp, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const timeline = [
  {
    phase: '1단계',
    title: '기반 구축',
    duration: '3개월',
    items: [
      '발전소 1개소 데이터 수집 체계 구축',
      'SCADA 시스템 연동 인터페이스 개발',
      '디지털 트윈 프로토타입 제작',
    ],
    budget: '1.5억원',
  },
  {
    phase: '2단계',
    title: 'AI 모델 개발',
    duration: '6개월',
    items: [
      'AI 모델 학습 (6개월 데이터)',
      '강화학습 기반 운영 최적화 알고리즘',
      '시민 참여 앱 베타 출시',
    ],
    budget: '2억원',
  },
  {
    phase: '3단계',
    title: '본격 운영',
    duration: '12개월',
    items: [
      '서부발전 전 발전소 확대',
      '시민 참여자 1만명 확보',
      '해외 수출 모델 개발',
    ],
    budget: '1.5억원',
  },
];

const effects = [
  {
    category: '발전소 운영',
    items: [
      { label: '발전 효율 향상', value: '15%', icon: TrendingUp },
      { label: '연간 운영비 절감', value: '100억원', icon: Building2 },
      { label: '유지보수 비용 절감', value: '20%', icon: CheckCircle2 },
    ],
  },
  {
    category: '탄소 감축',
    items: [
      { label: '연간 탄소 감축', value: '30만톤', icon: Leaf },
      { label: '피크타임 수요 감소', value: '5%', icon: TrendingUp },
      { label: '1인당 연간 절감', value: '100kg', icon: Users },
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Badge variant="outline" className="text-emerald-400 border-emerald-400/50 mb-4">
            한국서부발전 2025 혁신 아이디어 공모전
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            국민과 함께하는{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              투명한 탄소중립
            </span>
            {' '}발전소
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            AI 디지털 트윈 + 시민 참여형 탄소저감 플랫폼
          </p>
        </motion.div>

        {/* Problem Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-orange-500/20 bg-orange-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-400">
                <Lightbulb className="w-5 h-5" />
                제안 배경
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                발전소는 우리 삶에 없어서는 안 될 핵심 인프라입니다. 하지만 대부분의 국민에게 발전소는 여전히
                <strong className="text-foreground"> '멀고 닫힌 공간'</strong>으로 인식되고 있습니다.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-background border border-orange-500/20">
                  <h4 className="font-medium mb-2">현재 문제점</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 내가 사용하는 전기가 어디서 어떻게 만들어지는지 알 방법 없음</li>
                    <li>• 전기 절약이 탄소배출 감소에 기여하는지 체감 불가</li>
                    <li>• 에너지 정책이 일방향적 (정부 → 국민)</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-background border border-emerald-500/20">
                  <h4 className="font-medium mb-2">해결 방향</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 발전소 운영을 투명하게 공개</li>
                    <li>• 시민이 탄소저감에 직접 기여하는 쌍방향 플랫폼</li>
                    <li>• 양방향 에너지 민주주의 실현</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Core Concept */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                핵심 콘셉트
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: '발전소 디지털 트윈',
                    description: '발전소 설비와 운영 현황을 실시간 시각화하여 투명하게 공개',
                    icon: Building2,
                    color: 'from-emerald-500 to-cyan-500',
                  },
                  {
                    title: 'AI 최적화 엔진',
                    description: '강화학습 기반 발전 효율 최적화 및 탄소배출 최소화',
                    icon: Brain,
                    color: 'from-blue-500 to-indigo-500',
                  },
                  {
                    title: '시민 참여 앱',
                    description: '개인별 탄소 기여도 계산 및 포인트 적립 시스템',
                    icon: Users,
                    color: 'from-violet-500 to-purple-500',
                  },
                  {
                    title: '투명한 인센티브',
                    description: '블록체인 기반 기여도 기록 및 포인트 전환 시스템',
                    icon: Award,
                    color: 'from-orange-500 to-red-500',
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex gap-4 p-4 rounded-lg border border-border hover:border-emerald-500/50 transition-colors">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Technology */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border-blue-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-blue-400" />
                AI/디지털 기술 활용
              </CardTitle>
              <CardDescription>혁신적인 기술 스택으로 구현</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: '디지털 트윈', desc: 'Unity/Unreal 기반 3D 시각화' },
                  { name: '강화학습', desc: 'DQN/PPO 발전 최적화' },
                  { name: 'LSTM 예측', desc: '전력 수요 예측 95%+' },
                  { name: '블록체인', desc: '투명한 인센티브 관리' },
                ].map((tech) => (
                  <div key={tech.name} className="p-4 rounded-lg bg-background/50 text-center">
                    <h4 className="font-bold text-blue-400 mb-1">{tech.name}</h4>
                    <p className="text-xs text-muted-foreground">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-400" />
                실행 로드맵
              </CardTitle>
              <CardDescription>총 예산: 약 5억원</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {timeline.map((phase, index) => (
                  <div key={phase.phase} className="relative">
                    {index < timeline.length - 1 && (
                      <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-emerald-500/50 to-transparent -z-10" />
                    )}
                    <div className="p-4 rounded-lg border border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className="bg-emerald-500">{phase.phase}</Badge>
                        <span className="text-sm text-muted-foreground">{phase.duration}</span>
                      </div>
                      <h3 className="font-bold mb-2">{phase.title}</h3>
                      <ul className="text-sm text-muted-foreground space-y-1 mb-3">
                        {phase.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Badge variant="outline" className="text-orange-400 border-orange-400/50">
                        {phase.budget}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Expected Effects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                기대효과
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {effects.map((category) => (
                  <div key={category.category} className="space-y-3">
                    <h3 className="font-bold text-lg">{category.category}</h3>
                    {category.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-3">
                            <Icon className="w-5 h-5 text-emerald-400" />
                            <span>{item.label}</span>
                          </div>
                          <Badge variant="secondary" className="text-emerald-400 bg-emerald-500/10">
                            {item.value}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Policy Alignment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>정부정책 연계</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: '탄소중립 2050', color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
                  { name: '에너지 전환 정책', color: 'bg-blue-500/10 border-blue-500/30 text-blue-400' },
                  { name: '한국판 디지털 뉴딜', color: 'bg-violet-500/10 border-violet-500/30 text-violet-400' },
                  { name: '사회적 가치 실현', color: 'bg-orange-500/10 border-orange-500/30 text-orange-400' },
                ].map((policy) => (
                  <div key={policy.name} className={`p-4 rounded-lg border text-center ${policy.color}`}>
                    <CheckCircle2 className="w-6 h-6 mx-auto mb-2" />
                    <span className="font-medium text-sm">{policy.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center py-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            투명한 발전소, 참여하는 시민
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            대한민국 최초의 <strong className="text-emerald-400">에너지 민주주의</strong>를
            한국서부발전이 이끌어갑니다.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600">
                대시보드 체험하기
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/citizen">
              <Button size="lg" variant="outline">
                시민 참여 앱 보기
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
