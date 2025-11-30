'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Activity, BarChart3, Users, Brain, Leaf, Zap, Globe, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { savingsStats } from '@/lib/mock-data';

const slides = [
  {
    id: 1,
    icon: Activity,
    title: '디지털 트윈 대시보드',
    subtitle: '발전소를 한눈에',
    description: '발전소 운영 현황을 실시간으로 시각화하여\n투명하게 공개합니다.',
    href: '/dashboard',
    gradient: 'from-emerald-600 via-emerald-500 to-cyan-500',
    bgGradient: 'from-emerald-950 via-emerald-900/50 to-background',
    buttonColor: 'bg-white text-emerald-600 hover:bg-white/90',
    bgImage: '/images/slide1.jpg',
    stats: [
      { label: '발전량', value: '485', unit: 'MW' },
      { label: '효율', value: '42.5', unit: '%' },
      { label: '가동률', value: '97', unit: '%' },
    ],
  },
  {
    id: 2,
    icon: BarChart3,
    title: '탄소배출 모니터링',
    subtitle: '탄소중립을 향해',
    description: '시간대별 탄소배출량을 추적하고\n목표 대비 달성률을 실시간으로 확인합니다.',
    href: '/carbon',
    gradient: 'from-orange-600 via-orange-500 to-red-500',
    bgGradient: 'from-orange-950 via-orange-900/50 to-background',
    buttonColor: 'bg-white text-orange-600 hover:bg-white/90',
    bgImage: '/images/slide2.jpg',
    stats: [
      { label: '일일 절감', value: '1,250', unit: '톤' },
      { label: '목표 달성률', value: '85', unit: '%' },
      { label: '전년 대비', value: '-15', unit: '%' },
    ],
  },
  {
    id: 3,
    icon: Users,
    title: '시민 참여 앱',
    subtitle: '함께 만드는 변화',
    description: '에너지 절약으로 탄소저감에 기여하고\n포인트를 적립하세요.',
    href: '/citizen',
    gradient: 'from-violet-600 via-violet-500 to-purple-500',
    bgGradient: 'from-violet-950 via-violet-900/50 to-background',
    buttonColor: 'bg-white text-violet-600 hover:bg-white/90',
    bgImage: '/images/slide3.jpg',
    stats: [
      { label: '참여 시민', value: '12,453', unit: '명' },
      { label: '적립 포인트', value: '2.5M', unit: 'P' },
      { label: '나무 환산', value: '45,000', unit: '그루' },
    ],
  },
  {
    id: 4,
    icon: Brain,
    title: 'AI 최적화 시뮬레이션',
    subtitle: '스마트한 에너지',
    description: 'AI가 전력 수요를 예측하고\n최적의 발전 믹스를 추천합니다.',
    href: '/ai-optimization',
    gradient: 'from-blue-600 via-blue-500 to-indigo-500',
    bgGradient: 'from-blue-950 via-blue-900/50 to-background',
    buttonColor: 'bg-white text-blue-600 hover:bg-white/90',
    bgImage: '/images/slide4.jpg',
    stats: [
      { label: 'AI 정확도', value: '97.8', unit: '%' },
      { label: '효율 향상', value: '+15', unit: '%' },
      { label: '비용 절감', value: '45', unit: '억/월' },
    ],
  },
];

const features = [
  {
    icon: Activity,
    title: '디지털 트윈 대시보드',
    description: '발전소 운영 현황을 실시간으로 시각화하여 투명하게 공개합니다.',
    href: '/dashboard',
    color: 'from-emerald-500 to-cyan-500',
  },
  {
    icon: BarChart3,
    title: '탄소배출 모니터링',
    description: '시간대별 탄소배출량을 추적하고 목표 대비 달성률을 확인합니다.',
    href: '/carbon',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Users,
    title: '시민 참여 앱',
    description: '에너지 절약으로 탄소저감에 기여하고 포인트를 적립하세요.',
    href: '/citizen',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: Brain,
    title: 'AI 최적화 시뮬레이션',
    description: 'AI가 전력 수요를 예측하고 최적의 발전 믹스를 추천합니다.',
    href: '/ai-optimization',
    color: 'from-blue-500 to-indigo-500',
  },
];

const stats = [
  { label: '일일 탄소 절감', value: savingsStats.dailyCarbonReduction.toLocaleString(), unit: '톤', icon: Leaf },
  { label: '월간 비용 절감', value: (savingsStats.monthlyCostSaving / 100000000).toFixed(0), unit: '억원', icon: Zap },
  { label: '나무 환산', value: savingsStats.annualTreeEquivalent.toLocaleString(), unit: '그루/년', icon: Globe },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="min-h-screen">
      {/* Fullscreen Hero Slider */}
      <section className="relative h-[calc(100vh-4rem)] overflow-hidden">
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => {
            if (index !== currentSlide) return null;
            const Icon = slide.icon;

            return (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${slide.bgImage})` }}
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60" />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-b ${slide.bgGradient} opacity-80`} />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent" />

                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className={`absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-gradient-to-br ${slide.gradient} blur-3xl`}
                  />
                  <motion.div
                    animate={{
                      scale: [1.2, 1, 1.2],
                      opacity: [0.1, 0.15, 0.1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, delay: 1 }}
                    className={`absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full bg-gradient-to-tr ${slide.gradient} blur-3xl`}
                  />
                </div>

                {/* Content */}
                <div className="relative h-full flex items-center">
                  <div className="container px-4 mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                      {/* Left Content */}
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                      >
                        <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r ${slide.gradient} mb-6`}>
                          <Icon className="w-5 h-5 text-white" />
                          <span className="text-white font-medium">{slide.subtitle}</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                          <span className={`bg-gradient-to-r ${slide.gradient} bg-clip-text text-transparent`}>
                            {slide.title}
                          </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-muted-foreground mb-8 whitespace-pre-line">
                          {slide.description}
                        </p>

                        <Link href={slide.href}>
                          <Button size="lg" className={`${slide.buttonColor} px-8 py-6 text-lg font-semibold`}>
                            자세히 보기
                            <ArrowRight className="ml-2 w-5 h-5" />
                          </Button>
                        </Link>
                      </motion.div>

                      {/* Right Content - Stats */}
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="hidden lg:block"
                      >
                        <div className="grid grid-cols-1 gap-4">
                          {slide.stats.map((stat, i) => (
                            <motion.div
                              key={stat.label}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                              className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
                            >
                              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                              <div className="text-4xl font-bold">
                                {stat.value}
                                <span className={`text-lg ml-1 bg-gradient-to-r ${slide.gradient} bg-clip-text text-transparent`}>
                                  {stat.unit}
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors z-10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors z-10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              className={`relative h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-12 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
            >
              {index === currentSlide && isAutoPlaying && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5, ease: 'linear' }}
                  className={`absolute inset-0 rounded-full bg-gradient-to-r ${slides[currentSlide].gradient} origin-left`}
                />
              )}
            </button>
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute bottom-8 right-8 text-white/60 text-sm z-10">
          <span className="text-white font-bold text-lg">{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className="mx-2">/</span>
          <span>{String(slides.length).padStart(2, '0')}</span>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border/40 bg-card/50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 mb-4">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                    {stat.value}
                    <span className="text-lg text-emerald-400 ml-1">{stat.unit}</span>
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">핵심 기능</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              AI와 디지털 기술로 발전소 운영을 투명하게 공개하고,
              시민이 직접 탄소저감에 참여할 수 있는 쌍방향 플랫폼
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link href={feature.href}>
                    <Card className="group h-full hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <CardTitle className="flex items-center gap-2">
                          {feature.title}
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </CardTitle>
                        <CardDescription className="text-base">
                          {feature.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border/40">
        <div className="container px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              투명한 발전소, 참여하는 시민
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              대한민국 최초의 <strong className="text-emerald-400">에너지 민주주의</strong>를
              한국서부발전이 이끌어갑니다.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/citizen">
                <Button size="lg" className="bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white">
                  <Users className="mr-2 w-4 h-4" />
                  시민 참여하기
                </Button>
              </Link>
              <Link href="/ai-optimization">
                <Button size="lg" variant="outline">
                  <Brain className="mr-2 w-4 h-4" />
                  AI 최적화 보기
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/40 bg-card/30">
        <div className="container px-4 mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 한국서부발전 AI 디지털 트윈 플랫폼 (프로토타입)</p>
          <p className="mt-2">
            본 프로토타입은 2025 혁신 아이디어 공모전 제출용으로 제작되었습니다.
          </p>
          <p className="mt-2 text-yellow-500/80">
            * 본 페이지의 모든 데이터는 시연용 목업(Mock-up) 데이터입니다.
          </p>
          <div className="mt-4 pt-4 border-t border-border/40">
            <p className="text-foreground font-medium">제작자: 박용환</p>
            <p className="mt-1">연락처: 010-7939-3123</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
