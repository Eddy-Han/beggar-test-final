import { useState } from 'react'; // React, useEffect 제거됨 (에러 원인 1 제거)
import { 
  Wallet, 
  ShoppingBag, 
  Calculator, 
  Tent, 
  Sparkles, 
  Coins, 
  CreditCard, 
  Utensils, 
  AlertTriangle, 
  RefreshCcw, 
  Share2,
  Skull,
  Ghost,
  Brain,
  Leaf
} from 'lucide-react';

// --- Google Fonts 로드 (Jua & Gaegu) ---
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Gaegu:wght@300;400;700&family=Jua&display=swap');
    
    body {
      font-family: 'Jua', sans-serif;
      background-color: #e6dac8;
      background-image: radial-gradient(#d1c4b0 20%, transparent 20%),
                        radial-gradient(#d1c4b0 20%, transparent 20%);
      background-position: 0 0, 10px 10px;
      background-size: 20px 20px;
    }
    
    .font-hand {
      font-family: 'Gaegu', cursive;
    }

    .torn-paper {
      position: relative;
      background: #fdfbf7;
      box-shadow: 2px 3px 10px rgba(0,0,0,0.1);
    }
    
    /* 찢어진 종이 효과 CSS (상단) */
    .torn-top::before {
      content: "";
      position: absolute;
      top: -10px;
      left: 0;
      width: 100%;
      height: 10px;
      background: linear-gradient(45deg, transparent 33.333%, #fdfbf7 33.333%, #fdfbf7 66.667%, transparent 66.667%),
                  linear-gradient(-45deg, transparent 33.333%, #fdfbf7 33.333%, #fdfbf7 66.667%, transparent 66.667%);
      background-size: 20px 20px;
    }

    /* 찢어진 종이 효과 CSS (하단) */
    .torn-bottom::after {
      content: "";
      position: absolute;
      bottom: -10px;
      left: 0;
      width: 100%;
      height: 10px;
      background: linear-gradient(45deg, transparent 33.333%, #fdfbf7 33.333%, #fdfbf7 66.667%, transparent 66.667%),
                  linear-gradient(-45deg, transparent 33.333%, #fdfbf7 33.333%, #fdfbf7 66.667%, transparent 66.667%);
      background-size: 20px 20px;
      transform: rotate(180deg);
    }
    
    .wiggle:hover {
      animation: wiggle 0.5s ease-in-out infinite;
    }
    
    @keyframes wiggle {
      0% { transform: rotate(0deg); }
      25% { transform: rotate(-3deg); }
      50% { transform: rotate(3deg); }
      75% { transform: rotate(-1deg); }
      100% { transform: rotate(0deg); }
    }
  `}</style>
);

// --- 데이터 정의 ---

const questions = [
  {
    id: 1,
    q: "월급이 들어오는 날, 나는?",
    icon: <Wallet className="w-8 h-8 text-green-700" />,
    options: [
      { text: "기분 좋으니 바로 탕진 (Flex!)", score: 1 },
      { text: "필요한 것부터 사고 조금 즐김", score: 2 },
      { text: "사고 싶은 건 사고 나머지는 아낌", score: 3 },
      { text: "예산 먼저 짜고 그 안에서 소비", score: 4 },
      { text: "큰 계획 위해 바로 적금·예비비로 이동", score: 5 },
    ]
  },
  {
    id: 2,
    q: "친구가 갑자기 약속 잡자 하면?",
    icon: <Utensils className="w-8 h-8 text-orange-600" />,
    options: [
      { text: "고민 없이 바로 OK (지갑 생각 X)", score: 1 },
      { text: "되도록 참여, 대신 저렴한 선택", score: 2 },
      { text: "예산 보면서 참여 여부 결정", score: 3 },
      { text: "일정·비용 정리 후 선택", score: 4 },
      { text: "지출 계획 깨지면 과감히 거절", score: 5 },
    ]
  },
  {
    id: 3,
    q: "사고 싶은 옷/물건을 봤을 때 나는?",
    icon: <ShoppingBag className="w-8 h-8 text-pink-600" />,
    options: [
      { text: "지금 안 사면 평생 후회! 바로 구매", score: 1 },
      { text: "조금 고민 후 결국 삼", score: 2 },
      { text: "할인·쿠폰·중고 먼저 확인", score: 3 },
      { text: "예산 범위 내일 때만 삼", score: 4 },
      { text: "꼭 필요한 게 아니면 거의 안 산다", score: 5 },
    ]
  },
  {
    id: 4,
    q: "식비 관리 스타일은?",
    icon: <Utensils className="w-8 h-8 text-yellow-600" />,
    options: [
      { text: "배고프면 바로 배달 (맛이 최고)", score: 1 },
      { text: "편의점·가벼운 외식 위주", score: 2 },
      { text: "학식/저렴한 메뉴 위주로 조절", score: 3 },
      { text: "도시락, 간단 조리로 관리", score: 4 },
      { text: "식단·예산 철저 관리 + 낭비 없음", score: 5 },
    ]
  },
  {
    id: 5,
    q: "예상치 못한 지출이 생기면?",
    icon: <AlertTriangle className="w-8 h-8 text-red-600" />,
    options: [
      { text: "카드 긁고 생각은 나중에", score: 1 },
      { text: "일단 결제는 하지만 약간 줄임", score: 2 },
      { text: "지출 기록하며 조절", score: 3 },
      { text: "계획 재정비 후 지출 조절", score: 4 },
      { text: "비상금에서 처리, 생활 타격 0", score: 5 },
    ]
  }
];

const results = [
  {
    range: [5, 9],
    title: "탕진잼 거지",
    subtitle: "인생은 한 방! 통장은 텅장!",
    desc: "“있는 대로 즐긴다! 인생은 원래 탕진잼이지.”\n오늘만 사는 당신. 미래의 당신이 과거의 당신을 원망할지도 모르지만, 지금 이 순간만큼은 누구보다 행복합니다.",
    color: "text-red-600",
    bg: "bg-red-50",
    borderColor: "border-red-400",
    charIcon: <div className="relative">
      <Skull size={80} className="text-gray-400" />
      <Sparkles size={40} className="absolute -top-2 -right-2 text-yellow-400 animate-pulse" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-red-600 rotate-12">FLEX</div>
    </div>
  },
  {
    range: [10, 14],
    title: "소소한 사치 거지",
    subtitle: "작은 행복은 포기 못 해!",
    desc: "“기본은 아끼지만 내 행복 포인트는 절대 놓치지 않아.”\n밥은 편의점에서 먹어도 커피는 스타벅스. 나만의 확실한 행복 영역에는 돈을 아끼지 않는 타입입니다.",
    color: "text-pink-600",
    bg: "bg-pink-50",
    borderColor: "border-pink-400",
    charIcon: <div className="relative">
      <ShoppingBag size={80} className="text-pink-300" />
      <div className="absolute bottom-0 right-0 bg-yellow-400 rounded-full p-2 border-2 border-black">
        <Sparkles size={24} className="text-white" />
      </div>
    </div>
  },
  {
    range: [15, 18],
    title: "전략형 거지",
    subtitle: "쿠폰은 나의 무기",
    desc: "“쿠폰·할인·중고… 머리로 돈을 굴린다.”\n남들이 제값 주고 살 때 당신은 할인 코드를 검색합니다. 가성비를 따지는 스마트한 소비 패턴을 가지고 있군요.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    borderColor: "border-blue-400",
    charIcon: <div className="relative">
      <Brain size={80} className="text-blue-300" />
      <CreditCard size={40} className="absolute -bottom-2 -right-2 text-green-600 transform -rotate-12" />
    </div>
  },
  {
    range: [19, 22],
    title: "생존모드 거지",
    subtitle: "극한의 아나바다",
    desc: "“지출이면 바로 경고음. 필요 최소한으로 생존.”\n숨만 쉬어도 돈이 나간다는 사실을 뼈저리게 알고 있습니다. 불필요한 지출은 죄악! 철저한 방어형 재테크.",
    color: "text-gray-700",
    bg: "bg-gray-200",
    borderColor: "border-gray-500",
    charIcon: <div className="relative">
      <Tent size={80} className="text-green-800" />
      <AlertTriangle size={30} className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-red-500 animate-bounce" />
    </div>
  },
  {
    range: [23, 25],
    title: "초월형 거지",
    subtitle: "돈이 나를 따르리라",
    desc: "“돈보다 가치·습관 중심으로 사는 경지.”\n거의 경제 수행자 수준. 물욕을 버렸거나, 이미 통제력이 만렙입니다. 거지가 아니라 사실 '숨겨진 부자'의 자질일지도?",
    color: "text-purple-700",
    bg: "bg-purple-100",
    borderColor: "border-purple-500",
    charIcon: <div className="relative">
      <Ghost size={80} className="text-purple-400 opacity-50" />
      <Leaf size={40} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-600" />
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-20 h-2 bg-yellow-300 rounded-full blur-sm opacity-70"></div>
    </div>
  }
];

export default function App() {
  const [step, setStep] = useState('start'); 
  const [currentQ, setCurrentQ] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleStart = () => {
    setStep('quiz');
    setCurrentQ(0);
    setTotalScore(0);
  };

  // score의 타입(: number)을 명시 (에러 원인 2 제거)
  const handleAnswer = (score: number) => {
    const nextScore = totalScore + score;
    if (currentQ < questions.length - 1) {
      setTotalScore(nextScore);
      setCurrentQ(currentQ + 1);
    } else {
      setTotalScore(nextScore);
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep('result');
      }, 1500); 
    }
  };

  const getResult = () => {
    return results.find(r => totalScore >= r.range[0] && totalScore <= r.range[1]) || results[0];
  };

  const currentResult = step === 'result' ? getResult() : null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <FontLoader />

      {/* Main Card Container */}
      <div className="w-full max-w-md torn-paper torn-top torn-bottom px-6 py-12 relative transition-all duration-300">
        
        <div className="absolute top-4 right-4 transform rotate-12 opacity-80">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg border-2 border-dashed border-white">
            <span className="text-white font-hand font-bold text-xl -rotate-12">HOT!</span>
          </div>
        </div>

        {/* --- START PAGE --- */}
        {step === 'start' && (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="space-y-2">
              <span className="inline-block bg-black text-white px-3 py-1 font-hand text-lg transform -rotate-2">
                내 소비 습관 분석
              </span>
              <h1 className="text-5xl md:text-6xl font-black text-gray-800 tracking-tighter drop-shadow-sm mt-2 leading-tight">
                거지 유형<br/>
                <span className="text-amber-700">테스트</span>
              </h1>
              <p className="font-hand text-xl text-gray-600 mt-4">
                "나는 과연 어떤 종류의 거지일까?"
              </p>
            </div>

            <div className="flex justify-center my-8">
              <div className="relative">
                <div className="w-40 h-40 bg-gray-200 rounded-full flex items-center justify-center border-4 border-dashed border-gray-400">
                  <Coins size={60} className="text-gray-500" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-2 border-2 border-black rounded-lg transform rotate-6">
                  <span className="font-bold text-sm">100% 리얼</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleStart}
              className="w-full bg-black text-white text-2xl py-4 rounded-sm font-bold hover:bg-gray-800 transition-colors transform hover:-translate-y-1 shadow-lg border-2 border-gray-500 border-dashed wiggle"
            >
              테스트 시작하기
            </button>
            <p className="text-xs text-gray-400 mt-4">※ 재미로만 보세요. 뼈 맞아도 책임 안 짐.</p>
          </div>
        )}

        {/* --- QUIZ PAGE --- */}
        {step === 'quiz' && !loading && (
          <div className="space-y-6 animate-fade-in">
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-4 rounded-full border-2 border-black overflow-hidden relative">
              <div 
                className="bg-amber-500 h-full transition-all duration-300 ease-out flex items-center justify-end pr-1"
                style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
              >
                <div className="w-2 h-2 bg-white rounded-full opacity-50"></div>
              </div>
            </div>
            <div className="text-right font-hand text-lg text-gray-500">
              {currentQ + 1} / {questions.length}
            </div>

            {/* Question */}
            <div className="text-center py-4">
              <div className="flex justify-center mb-4">
                <div className="bg-amber-100 p-4 rounded-full border-2 border-amber-800 border-dashed">
                  {questions[currentQ].icon}
                </div>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 break-keep leading-snug">
                Q{questions[currentQ].id}. {questions[currentQ].q}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {questions[currentQ].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(opt.score)}
                  className="w-full text-left p-4 bg-white border-2 border-gray-300 rounded-lg hover:bg-amber-50 hover:border-amber-500 transition-all shadow-sm active:scale-95 group"
                >
                  <span className="font-hand text-xl text-gray-700 group-hover:text-amber-800">
                    {opt.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* --- LOADING --- */}
        {loading && (
          <div className="text-center py-20 animate-pulse space-y-4">
            <Calculator size={60} className="mx-auto text-gray-600 animate-bounce" />
            <h2 className="text-2xl font-bold">영수증 분석 중...</h2>
            <p className="font-hand text-lg text-gray-500">당신의 소비 패턴을 낱낱이 파헤치는 중입니다.</p>
          </div>
        )}

        {/* --- RESULT PAGE --- */}
        {step === 'result' && currentResult && (
          <div className="space-y-6 animate-fade-in text-center">
            <div className="border-b-2 border-dashed border-gray-300 pb-4">
              <span className="font-hand text-xl text-gray-500">나의 거지 유형은?</span>
            </div>

            {/* Result Card */}
            <div className={`p-6 rounded-xl border-4 ${currentResult.borderColor} ${currentResult.bg} shadow-inner transform rotate-1`}>
              <div className="flex justify-center mb-6">
                {currentResult.charIcon}
              </div>
              
              <h2 className={`text-3xl md:text-4xl font-black mb-2 ${currentResult.color}`}>
                {currentResult.title}
              </h2>
              <p className="font-bold text-gray-700 text-lg mb-4 bg-white/50 inline-block px-2 rounded">
                "{currentResult.subtitle}"
              </p>
              
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm text-left">
                <p className="font-hand text-xl leading-relaxed whitespace-pre-wrap text-gray-800">
                  {currentResult.desc}
                </p>
              </div>
            </div>

            {/* Score Badge */}
            <div className="flex justify-center gap-2 font-hand text-gray-500 text-sm">
              <span>총점: {totalScore}점</span>
              <span>|</span>
              <span>유형: {['탕진', '사치', '전략', '생존', '초월'][Math.floor((totalScore-5)/5)] || '불명'}</span>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              <button 
                onClick={handleStart}
                className="flex items-center justify-center gap-2 bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300 transition-colors"
              >
                <RefreshCcw size={18} />
                다시 하기
              </button>
              <button 
                onClick={() => {
                   alert("결과가 복사되었습니다! (마음 속으로)"); 
                }}
                className="flex items-center justify-center gap-2 bg-amber-500 text-white py-3 rounded-lg font-bold hover:bg-amber-600 transition-colors shadow-md"
              >
                <Share2 size={18} />
                공유하기
              </button>
            </div>
          </div>
        )}

      </div>
      
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 opacity-20 flex flex-wrap gap-12 p-10 justify-between overflow-hidden">
        <Coins size={100} className="transform rotate-45" />
        <ShoppingBag size={120} className="transform -rotate-12" />
        <Wallet size={80} className="transform rotate-180" />
        <CreditCard size={150} className="transform rotate-6" />
      </div>
    </div>
  );
}