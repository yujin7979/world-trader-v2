import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { COUNTRIES, STEP_GUIDES, buildPairSetup } from './data/gameData';
import Step1Select from './components/Step1Select';
import Step2Market from './components/Step2Market';
import Step3Trade from './components/Step3Trade';
import Step4Analyze from './components/Step4Analyze';
import Step5Quiz from './components/Step5Quiz';

const STEPS = [
  { num: 1, title: '나라 선택', emoji: '🗺️' },
  { num: 2, title: '생산·시장', emoji: '🏪' },
  { num: 3, title: '수출·수입', emoji: '🚢' },
  { num: 4, title: '결과 분석', emoji: '📊' },
  { num: 5, title: '퀴즈·정리', emoji: '🏆' },
];

export default function App() {
  const [step, setStep] = useState(1);
  const [countryAId, setCountryAId] = useState('sun');
  const [countryBId, setCountryBId] = useState('snow');

  const countryA = useMemo(
    () => COUNTRIES.find((c) => c.id === countryAId) || COUNTRIES[0],
    [countryAId]
  );
  const countryB = useMemo(
    () => COUNTRIES.find((c) => c.id === countryBId) || COUNTRIES[1],
    [countryBId]
  );

  const pairSetup = useMemo(
    () => buildPairSetup(countryA, countryB),
    [countryA, countryB]
  );

  const [invA, setInvA] = useState(() => ({ ...pairSetup.initInvA }));
  const [invB, setInvB] = useState(() => ({ ...pairSetup.initInvB }));
  const [moneyA, setMoneyA] = useState(() => countryA.initialMoney);
  const [moneyB, setMoneyB] = useState(() => countryB.initialMoney);
  const [trades, setTrades] = useState([]);

  const resetStateForCountries = (nextAId, nextBId) => {
    const cA = COUNTRIES.find((c) => c.id === nextAId) || COUNTRIES[0];
    const cB = COUNTRIES.find((c) => c.id === nextBId) || COUNTRIES[1];
    const setup = buildPairSetup(cA, cB);
    setInvA({ ...setup.initInvA });
    setInvB({ ...setup.initInvB });
    setMoneyA(cA.initialMoney);
    setMoneyB(cB.initialMoney);
    setTrades([]);
  };

  const handleSelectA = (id) => {
    setCountryAId(id);
    resetStateForCountries(id, countryBId);
  };

  const handleSelectB = (id) => {
    setCountryBId(id);
    resetStateForCountries(countryAId, id);
  };

  const handleExecuteTrade = ({ seller, buyer, goodId, qty, unitPrice, totalPrice }) => {
    if (seller === 'A') {
      setInvA((prev) => ({ ...prev, [goodId]: Math.max(0, (prev[goodId] || 0) - qty) }));
      setInvB((prev) => ({ ...prev, [goodId]: (prev[goodId] || 0) + qty }));
      setMoneyA((m) => m + totalPrice);
      setMoneyB((m) => m - totalPrice);
    } else {
      setInvB((prev) => ({ ...prev, [goodId]: Math.max(0, (prev[goodId] || 0) - qty) }));
      setInvA((prev) => ({ ...prev, [goodId]: (prev[goodId] || 0) + qty }));
      setMoneyB((m) => m + totalPrice);
      setMoneyA((m) => m - totalPrice);
    }
    setTrades((prev) => [...prev, { seller, buyer, goodId, qty, unitPrice, totalPrice }]);
  };

  const handleRestart = () => {
    setCountryAId('sun');
    setCountryBId('snow');
    resetStateForCountries('sun', 'snow');
    setStep(1);
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="container header-inner">
          <div className="brand-box">
            <div className="brand-logo" aria-hidden="true">🌍</div>
            <div>
              <h1 className="brand-title font-display">
                World Trader – 화폐로 배우는 수출·수입 무역 게임
              </h1>
              <p className="brand-sub">
                초등 6학년 사회 · 공통 상품 1개와 특산품 2개를 코인으로 수출·수입해 보아요!
              </p>
            </div>
          </div>

          <button type="button" className="btn-soft btn-sm" onClick={handleRestart}>
            <RotateCcw size={15} /> 처음부터
          </button>
        </div>
      </header>

      <nav className="stepper-wrap" aria-label="게임 단계">
        <div className="container stepper-5">
          {STEPS.map((s) => {
            const isActive = step === s.num;
            const isDone = step > s.num;
            const canClick = s.num <= 3 || trades.length > 0 || s.num <= step;
            return (
              <button
                key={s.num}
                type="button"
                disabled={!canClick}
                className={`step-pill ${isActive ? 'active' : isDone ? 'done' : ''}`}
                onClick={() => canClick && setStep(s.num)}
              >
                <span className="step-emoji">{isDone ? '✅' : s.emoji}</span>
                <div className="step-text-wrap">
                  <span className="step-tag">STEP {s.num}</span>
                  <span className="step-label">{s.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      <main className="main-content">
        <div className="container">
          <div className="guide-banner">
            <span style={{ fontSize: '1.3rem' }}>🪙</span>
            <span>{STEP_GUIDES[step]}</span>
          </div>

          {step === 1 && (
            <Step1Select
              countryAId={countryAId}
              countryBId={countryBId}
              onSelectA={handleSelectA}
              onSelectB={handleSelectB}
              onNext={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <Step2Market
              countryA={countryA}
              countryB={countryB}
              activeGoodIds={pairSetup.activeGoodIds}
              invA={invA}
              invB={invB}
              moneyA={moneyA}
              moneyB={moneyB}
              onPrev={() => setStep(1)}
              onNext={() => setStep(3)}
            />
          )}

          {step === 3 && (
            <Step3Trade
              countryA={countryA}
              countryB={countryB}
              activeGoodIds={pairSetup.activeGoodIds}
              invA={invA}
              invB={invB}
              moneyA={moneyA}
              moneyB={moneyB}
              trades={trades}
              onExecuteTrade={handleExecuteTrade}
              onResetTrades={() => resetStateForCountries(countryAId, countryBId)}
              onPrev={() => setStep(2)}
              onNext={() => setStep(4)}
            />
          )}

          {step === 4 && (
            <Step4Analyze
              countryA={countryA}
              countryB={countryB}
              initInvA={pairSetup.initInvA}
              initInvB={pairSetup.initInvB}
              invA={invA}
              invB={invB}
              moneyA={moneyA}
              moneyB={moneyB}
              trades={trades}
              onPrev={() => setStep(3)}
              onNext={() => setStep(5)}
            />
          )}

          {step === 5 && (
            <Step5Quiz
              countryA={countryA}
              countryB={countryB}
              onPrev={() => setStep(4)}
              onRestart={handleRestart}
            />
          )}
        </div>
      </main>
    </div>
  );
}
