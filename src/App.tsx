import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Car,
  HelpCircle,
  Home,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  CAR_BRANDS,
  FAMILIAR_CAR_IDS,
  MEDIUM_CAR_IDS,
  getCarLogoUrl,
  type CarBrand,
} from './data/carLogos';
import {
  COUNTRIES,
  COUNTRY_BY_CODE,
  FAMILIAR_COUNTRY_CODES,
  MEDIUM_COUNTRY_CODES,
  getFlagUrl,
  type CountryInfo,
} from './data/countries';
import { WorldMapHighlight } from './components/WorldMapHighlight';
import { FinaleCrownScene } from './components/FinaleCrownScene';
import { HomeCharactersScene } from './components/HomeCharactersScene';
import {
  launchAnswerFireworks,
  launchGrandFinaleFireworks,
  playFanfareSound,
} from './utils/celebration';

type QuizMode = 'car' | 'flag';
type Screen = 'home' | 'quiz' | 'finale';

const TOTAL_QUESTIONS = 20;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickNonRepeatingItems<T>(
  items: T[],
  count: number,
  storageKey: string,
  getId: (item: T) => string
): T[] {
  let seenIds: string[] = [];
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) seenIds = JSON.parse(raw) as string[];
  } catch {
    seenIds = [];
  }

  const seenSet = new Set(seenIds);
  const unseen = shuffleArray(items.filter((item) => !seenSet.has(getId(item))));
  let picked: T[] = [];

  if (unseen.length >= count) {
    picked = unseen.slice(0, count);
    seenIds = [...seenIds, ...picked.map(getId)];
  } else {
    // Exhausted unseen pool: take all remaining unseen, then fill from reshuffled seen items
    const pickedIds = new Set(unseen.map(getId));
    const remaining = shuffleArray(items.filter((item) => !pickedIds.has(getId(item))));
    picked = [...unseen, ...remaining.slice(0, count - unseen.length)];
    seenIds = picked.map(getId);
  }

  try {
    localStorage.setItem(storageKey, JSON.stringify(seenIds));
  } catch {
    // Ignore storage errors
  }

  return picked;
}

function buildTieredQuiz<T>(
  items: T[],
  tier1Set: Set<string>,
  tier2Set: Set<string>,
  storagePrefix: string,
  getId: (item: T) => string
): T[] {
  const tier1Pool = items.filter((item) => tier1Set.has(getId(item)));
  const tier2Pool = items.filter((item) => tier2Set.has(getId(item)));
  const tier3Pool = items.filter(
    (item) => !tier1Set.has(getId(item)) && !tier2Set.has(getId(item))
  );

  // 아주 잘 아는 문제 2~3개 + 알 수도 있는 문제 14개 + 모를 수도 있는 문제 나머지(3~4개)
  const tier1Count = 2 + Math.floor(Math.random() * 2); // 2 or 3
  const tier2Count = 14;
  const tier3Count = TOTAL_QUESTIONS - tier1Count - tier2Count; // 3 or 4

  const selected = [
    ...pickNonRepeatingItems(tier1Pool, tier1Count, `${storagePrefix}_t1`, getId),
    ...pickNonRepeatingItems(tier2Pool, tier2Count, `${storagePrefix}_t2`, getId),
    ...pickNonRepeatingItems(tier3Pool, tier3Count, `${storagePrefix}_t3`, getId),
  ];

  return shuffleArray(selected);
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [mode, setMode] = useState<QuizMode>('car');
  const [questions, setQuestions] = useState<(CarBrand | CountryInfo)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState<'correct' | 'unknown' | null>(null);
  const [imgError, setImgError] = useState(false);

  const startQuiz = (selectedMode: QuizMode) => {
    setMode(selectedMode);
    if (selectedMode === 'car') {
      setQuestions(
        buildTieredQuiz(
          CAR_BRANDS,
          FAMILIAR_CAR_IDS,
          MEDIUM_CAR_IDS,
          'quiz_seen_car_v2',
          (b) => b.id
        )
      );
    } else {
      setQuestions(
        buildTieredQuiz(
          COUNTRIES,
          FAMILIAR_COUNTRY_CODES,
          MEDIUM_COUNTRY_CODES,
          'quiz_seen_flag_v2',
          (c) => c.code
        )
      );
    }
    setCurrentIndex(0);
    setRevealed(null);
    setImgError(false);
    setScreen('quiz');
  };

  const handleRevealAnswer = (knewAnswer: boolean) => {
    if (revealed) return;
    setRevealed(knewAnswer ? 'correct' : 'unknown');
    if (knewAnswer) {
      launchAnswerFireworks();
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setScreen('finale');
      playFanfareSound();
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setRevealed(null);
    setImgError(false);
  };

  const goHome = () => {
    setScreen('home');
    setRevealed(null);
  };

  useEffect(() => {
    if (screen !== 'finale') return;
    const stopFireworks = launchGrandFinaleFireworks();
    return () => stopFireworks();
  }, [screen]);

  if (screen === 'home') {
    return (
      <main className="app-container">
        <section className="home-game-shell">
          <div className="home-game-bg-glow" aria-hidden="true" />

          <header className="home-game-header">
            <div className="home-game-kicker">20문제 세계 탐험</div>
            <h1 className="home-logo-wrap">
              <img
                src="/logo.png"
                alt="로서의 퀴즈랜드"
                className="home-logo-img"
              />
            </h1>
          </header>

          <div className="home-game-buttons">
            <button
              type="button"
              className="game-big-btn is-car"
              onClick={() => startQuiz('car')}
            >
              <Car size={26} strokeWidth={2.4} />
              <span>자동차 로고 퀴즈</span>
            </button>

            <button
              type="button"
              className="game-big-btn is-flag"
              onClick={() => startQuiz('flag')}
            >
              <MapIcon size={26} strokeWidth={2.4} />
              <span>국기 맞추기</span>
            </button>
          </div>

          <HomeCharactersScene />
        </section>
      </main>
    );
  }

  if (screen === 'finale') {
    return (
      <main className="app-container is-finale">
        <section className="finale-vip-card">
          <div className="finale-sunburst" aria-hidden="true" />

          <header className="finale-topbar">
            <button
              type="button"
              className="finale-back-btn"
              onClick={goHome}
              aria-label="홈으로 돌아가기"
            >
              <ArrowLeft size={20} strokeWidth={2.5} />
            </button>
            <span className="finale-topbar-title">퀴즈 완료</span>
            <span className="finale-topbar-spacer" />
          </header>

          <div className="finale-headline-box">
            <h1 className="finale-vip-title">
              20문제 모두 완료!
              <br />
              퀴즈랜드 정복 성공
            </h1>
            <p className="finale-vip-sub">
              {mode === 'car' ? '자동차 로고 퀴즈' : '국기 맞추기 퀴즈'} 클리어 🎉
            </p>
          </div>

          <FinaleCrownScene />

          <div className="finale-vip-actions">
            <button type="button" className="finale-orange-btn" onClick={goHome}>
              홈으로 가기
            </button>
            <button
              type="button"
              className="finale-retry-link"
              onClick={() => startQuiz(mode)}
            >
              <RotateCcw size={15} />
              <span>같은 퀴즈 다시 하기</span>
            </button>
          </div>
        </section>
      </main>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isCarMode = mode === 'car';
  const carItem = isCarMode ? (currentQuestion as CarBrand) : null;
  const countryItem: CountryInfo = isCarMode
    ? COUNTRY_BY_CODE[(currentQuestion as CarBrand).countryCode]
    : (currentQuestion as CountryInfo);

  const imageUrl = isCarMode
    ? getCarLogoUrl((currentQuestion as CarBrand).logoSlug)
    : getFlagUrl((currentQuestion as CountryInfo).code);

  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <main className="app-container">
      <section className="quiz-shell">
        <div className="quiz-header-area">
          <header className="quiz-topbar">
            <div className="quiz-topbar-left">
              <div className="quiz-mode-label">
                {isCarMode ? <Car size={18} /> : <MapIcon size={18} />}
                <span>{isCarMode ? '자동차 로고 퀴즈' : '국기 맞추기'}</span>
              </div>

              <span className="progress-counter">
                {currentIndex + 1} / {questions.length}
              </span>
            </div>

            <button type="button" className="home-btn" onClick={goHome}>
              <Home size={16} />
              홈으로
            </button>
          </header>

          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        <div className="quiz-center-area">
          <div className="image-frame">
            {!imgError ? (
              <img
                key={imageUrl}
                src={imageUrl}
                alt={isCarMode ? '자동차 로고 문제' : '국기 문제'}
                className={`quiz-image ${!isCarMode ? 'flag-img' : ''}`}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="image-fallback">
                {isCarMode ? <Car size={44} /> : <MapIcon size={44} />}
                <span>이미지를 불러올 수 없습니다</span>
              </div>
            )}
          </div>

          {revealed && (
            <div className="answer-panel">
              <div className={`answer-banner ${revealed === 'unknown' ? 'is-unknown' : ''}`}>
                <div className="answer-label">
                  {revealed === 'correct' ? '🎉 정답 공개!' : '💡 정답을 확인해 보세요!'}
                </div>
                {isCarMode && carItem ? (
                  <>
                    <div className="answer-main">
                      {carItem.brandKo} ({carItem.brandEn})
                    </div>
                    <div className="answer-sub">
                      <img
                        src={getFlagUrl(countryItem.code)}
                        alt={countryItem.nameKo}
                        className="mini-flag"
                      />
                      <span>
                        본사 국가: {countryItem.nameKo} ({countryItem.nameEn})
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="answer-main">
                      {countryItem.nameKo} ({countryItem.nameEn})
                    </div>
                    <div className="answer-sub">
                      <span>수도: {countryItem.capitalKo}</span>
                      <span>·</span>
                      <span>대륙: {countryItem.continentKo}</span>
                    </div>
                  </>
                )}
              </div>

              <WorldMapHighlight country={countryItem} />
            </div>
          )}
        </div>

        <div className="quiz-bottom-actions">
          {!revealed ? (
            <div className="answer-choice-row">
              <button
                type="button"
                className="reveal-btn"
                onClick={() => handleRevealAnswer(true)}
              >
                <Sparkles size={20} />
                정답
              </button>
              <button
                type="button"
                className="unknown-btn"
                onClick={() => handleRevealAnswer(false)}
              >
                <HelpCircle size={20} />
                몰라
              </button>
            </div>
          ) : (
            <button type="button" className="next-btn" onClick={handleNext}>
              <span>
                {currentIndex + 1 >= questions.length
                  ? '20문제 완료! 팡파레 보기'
                  : '다음 문제'}
              </span>
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
