// 발전소 실시간 데이터
export interface PowerPlantData {
  id: string;
  name: string;
  currentOutput: number;      // 현재 발전량 (MW)
  maxCapacity: number;        // 최대 용량 (MW)
  efficiency: number;         // 효율 (%)
  carbonEmission: number;     // 탄소배출량 (톤/시간)
  fuelType: string;           // 연료 타입
  status: 'running' | 'standby' | 'maintenance';
  temperature: number;        // 온도
  turbineRPM: number;        // 터빈 RPM
}

// 시민 참여 데이터
export interface CitizenData {
  id: string;
  name: string;
  region: string;
  carbonSaved: number;        // 절감 탄소량 (kg)
  points: number;             // 적립 포인트
  rank: number;               // 순위
  monthlyGoal: number;        // 월간 목표
  achievements: string[];     // 획득 배지
  treesEquivalent: number;    // 나무 환산
}

// AI 최적화 데이터
export interface OptimizationData {
  hour: number;
  predictedDemand: number;
  actualDemand: number;
}

// 발전 믹스 데이터
export interface EnergyMix {
  coal: number;
  lng: number;
  renewable: number;
  nuclear: number;
}

// 목업: 발전소 현황
export const powerPlantData: PowerPlantData = {
  id: 'taean-1',
  name: '태안화력발전소 1호기',
  currentOutput: 485,
  maxCapacity: 500,
  efficiency: 42.5,
  carbonEmission: 425,
  fuelType: 'LNG',
  status: 'running',
  temperature: 538,
  turbineRPM: 3600,
};

// 목업: 24시간 탄소배출 데이터
export const hourlyEmissions = [
  { hour: '00:00', emission: 380, target: 400 },
  { hour: '01:00', emission: 365, target: 400 },
  { hour: '02:00', emission: 350, target: 400 },
  { hour: '03:00', emission: 340, target: 400 },
  { hour: '04:00', emission: 355, target: 400 },
  { hour: '05:00', emission: 375, target: 400 },
  { hour: '06:00', emission: 410, target: 400 },
  { hour: '07:00', emission: 445, target: 400 },
  { hour: '08:00', emission: 480, target: 400 },
  { hour: '09:00', emission: 510, target: 400 },
  { hour: '10:00', emission: 495, target: 400 },
  { hour: '11:00', emission: 485, target: 400 },
  { hour: '12:00', emission: 470, target: 400 },
  { hour: '13:00', emission: 465, target: 400 },
  { hour: '14:00', emission: 480, target: 400 },
  { hour: '15:00', emission: 475, target: 400 },
  { hour: '16:00', emission: 460, target: 400 },
  { hour: '17:00', emission: 450, target: 400 },
  { hour: '18:00', emission: 470, target: 400 },
  { hour: '19:00', emission: 490, target: 400 },
  { hour: '20:00', emission: 475, target: 400 },
  { hour: '21:00', emission: 445, target: 400 },
  { hour: '22:00', emission: 420, target: 400 },
  { hour: '23:00', emission: 395, target: 400 },
];

// 목업: 시민 랭킹 데이터
export const citizenRankings: CitizenData[] = [
  { id: '1', name: '김*환', region: '서울 강남구', carbonSaved: 245.8, points: 12450, rank: 1, monthlyGoal: 200, achievements: ['eco_warrior', 'first_month', 'streak_30'], treesEquivalent: 12 },
  { id: '2', name: '이*정', region: '경기 수원시', carbonSaved: 198.5, points: 9920, rank: 2, monthlyGoal: 180, achievements: ['eco_starter', 'streak_14'], treesEquivalent: 10 },
  { id: '3', name: '박*수', region: '부산 해운대구', carbonSaved: 187.2, points: 9360, rank: 3, monthlyGoal: 200, achievements: ['eco_starter', 'first_month'], treesEquivalent: 9 },
  { id: '4', name: '최*희', region: '대전 유성구', carbonSaved: 165.9, points: 8295, rank: 4, monthlyGoal: 150, achievements: ['eco_starter'], treesEquivalent: 8 },
  { id: '5', name: '정*민', region: '인천 연수구', carbonSaved: 154.3, points: 7715, rank: 5, monthlyGoal: 160, achievements: ['eco_starter', 'streak_7'], treesEquivalent: 8 },
  { id: '6', name: '강*우', region: '광주 서구', carbonSaved: 142.7, points: 7135, rank: 6, monthlyGoal: 140, achievements: ['eco_starter'], treesEquivalent: 7 },
  { id: '7', name: '윤*진', region: '대구 수성구', carbonSaved: 138.4, points: 6920, rank: 7, monthlyGoal: 150, achievements: ['first_month'], treesEquivalent: 7 },
  { id: '8', name: '장*현', region: '울산 남구', carbonSaved: 125.6, points: 6280, rank: 8, monthlyGoal: 130, achievements: ['eco_starter'], treesEquivalent: 6 },
  { id: '9', name: '한*서', region: '세종시', carbonSaved: 118.9, points: 5945, rank: 9, monthlyGoal: 120, achievements: [], treesEquivalent: 6 },
  { id: '10', name: '서*영', region: '제주 제주시', carbonSaved: 112.3, points: 5615, rank: 10, monthlyGoal: 110, achievements: [], treesEquivalent: 5 },
];

// 목업: 현재 사용자 데이터
export const currentUser: CitizenData = {
  id: 'current',
  name: '박용환',
  region: '경기 용인시',
  carbonSaved: 127.5,
  points: 6375,
  rank: 8,
  monthlyGoal: 180,
  achievements: ['eco_starter', 'first_month', 'streak_7'],
  treesEquivalent: 6,
};

// 목업: AI 수요 예측 데이터
export const demandForecast: OptimizationData[] = [
  { hour: 0, predictedDemand: 42000, actualDemand: 41500 },
  { hour: 1, predictedDemand: 40500, actualDemand: 40200 },
  { hour: 2, predictedDemand: 39000, actualDemand: 38800 },
  { hour: 3, predictedDemand: 38500, actualDemand: 38200 },
  { hour: 4, predictedDemand: 39500, actualDemand: 39800 },
  { hour: 5, predictedDemand: 42000, actualDemand: 42500 },
  { hour: 6, predictedDemand: 48000, actualDemand: 48200 },
  { hour: 7, predictedDemand: 55000, actualDemand: 55500 },
  { hour: 8, predictedDemand: 62000, actualDemand: 61800 },
  { hour: 9, predictedDemand: 68000, actualDemand: 67500 },
  { hour: 10, predictedDemand: 72000, actualDemand: 71800 },
  { hour: 11, predictedDemand: 74000, actualDemand: 74200 },
  { hour: 12, predictedDemand: 73000, actualDemand: 72500 },
  { hour: 13, predictedDemand: 71000, actualDemand: 71200 },
  { hour: 14, predictedDemand: 72500, actualDemand: 72800 },
  { hour: 15, predictedDemand: 73500, actualDemand: 73200 },
  { hour: 16, predictedDemand: 72000, actualDemand: 71500 },
  { hour: 17, predictedDemand: 70000, actualDemand: 69800 },
  { hour: 18, predictedDemand: 68000, actualDemand: 68500 },
  { hour: 19, predictedDemand: 65000, actualDemand: 65200 },
  { hour: 20, predictedDemand: 60000, actualDemand: 59500 },
  { hour: 21, predictedDemand: 55000, actualDemand: 54800 },
  { hour: 22, predictedDemand: 50000, actualDemand: 49500 },
  { hour: 23, predictedDemand: 45000, actualDemand: 44800 },
];

// 목업: 발전 믹스 추천
export const currentMix: EnergyMix = {
  coal: 35,
  lng: 30,
  renewable: 20,
  nuclear: 15,
};

export const recommendedMix: EnergyMix = {
  coal: 25,
  lng: 35,
  renewable: 28,
  nuclear: 12,
};

// 목업: 챌린지 데이터
export const challenges = [
  {
    id: '1',
    title: '피크타임 절전 챌린지',
    description: '오후 2-5시 사이 전력 사용 10% 줄이기',
    reward: 500,
    participants: 12453,
    daysLeft: 5,
    progress: 72,
  },
  {
    id: '2',
    title: '주말 에너지 다이어트',
    description: '주말 동안 평일 대비 20% 절약',
    reward: 300,
    participants: 8921,
    daysLeft: 2,
    progress: 45,
  },
  {
    id: '3',
    title: '30일 연속 절약왕',
    description: '30일 연속으로 목표 달성하기',
    reward: 2000,
    participants: 3456,
    daysLeft: 23,
    progress: 23,
  },
];

// 목업: 전국 발전소 데이터
export const nationalPlants = [
  { name: '태안발전소', output: 4000, capacity: 4500, emission: 3800 },
  { name: '당진발전소', output: 3800, capacity: 4200, emission: 3600 },
  { name: '보령발전소', output: 2900, capacity: 3400, emission: 2750 },
  { name: '영흥발전소', output: 4200, capacity: 5000, emission: 4000 },
  { name: '신인천발전소', output: 1800, capacity: 2200, emission: 1200 },
];

// AI 정확도 통계
export const aiAccuracy = {
  overall: 97.8,
  peakHours: 96.2,
  offPeakHours: 98.9,
  mape: 2.1,  // Mean Absolute Percentage Error
};

// 절감 효과 통계
export const savingsStats = {
  dailyCarbonReduction: 1250,      // 톤/일
  monthlyCostSaving: 4500000000,   // 원/월 (45억)
  annualTreeEquivalent: 45000,     // 나무 그루
  efficiencyImprovement: 15.2,     // %
};
