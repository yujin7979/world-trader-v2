import React, { useState, useMemo } from 'react';
import { ArrowLeft, RotateCcw, CheckCircle2, HelpCircle, BookOpen } from 'lucide-react';

export default function Step5Quiz({ countryA, countryB, onPrev, onRestart }) {
  const questions = useMemo(
    () => [
      {
        id: 'q1',
        type: '수출과 수입',
        prompt: `${countryA.name}이 ${countryB.name}에 상품을 판매하고 화폐(코인)를 받았다면, ${countryA.name}은 무엇을 한 것일까요?`,
        options: ['수출 (다른 나라에 상품을 판매함)', '수입 (다른 나라에서 상품을 구매함)', '자급자족'],
        correctIndex: 0,
        hint: '우리나라에서 만든 상품을 다른 나라에 파는 것을 무엇이라고 할까요?',
        explanation: `맞아요! ${countryA.name}이 상품을 다른 나라에 판매한 것은 ‘수출’이고, 반대로 돈을 내고 사 온 ${countryB.name}은 ‘수입’한 거예요.`,
      },
      {
        id: 'q2',
        type: 'OX 퀴즈',
        prompt: '한 나라 안에서 구하기 어렵거나 부족한 상품을 얻기 위해 다른 나라와 거래하는 것을 국제무역이라고 한다.',
        options: ['O (맞아요)', 'X (틀려요)'],
        correctIndex: 0,
        hint: 'STEP 3에서 두 나라가 서로 부족한 상품을 사고판 활동을 떠올려 보세요!',
        explanation: '정답이에요! 나라마다 자연환경과 자원이 달라 부족한 상품을 다른 나라에서 사 오고, 남는 상품을 팔며 국제무역을 해요.',
      },
      {
        id: 'q3',
        type: '무역의 이점',
        prompt: '화폐를 이용해 국제무역을 하면 어떤 좋은 점이 있을까요?',
        options: [
          '원하는 상품을 필요한 만큼 사고팔 수 있어 두 나라 모두 생활이 편리해져요.',
          '한 나라가 다른 나라의 모든 돈을 빼앗을 수 있어요.',
          '우리나라에 있는 상품의 종류가 무조건 줄어들어요.',
        ],
        correctIndex: 0,
        hint: '무역 후 두 나라가 가지게 된 상품 종류를 비교해 보세요!',
        explanation: '정확해요! 화폐를 사용하면 물건의 가치를 쉽게 비교해 필요한 만큼 사고팔 수 있고, 두 나라 모두 다양한 상품을 누릴 수 있어요.',
      },
      {
        id: 'q4',
        type: '상호의존 관계',
        prompt: `${countryA.name}과 ${countryB.name}이 계속해서 필요한 상품을 수출하고 수입한다면 두 나라는 어떤 관계가 될까요?`,
        options: [
          '서로 필요한 것을 채워 주며 도움을 주고받는 상호의존 관계가 돼요.',
          '서로 아무런 영향을 주고받지 않는 관계가 돼요.',
          '다시는 거래할 수 없는 관계가 돼요.',
        ],
        correctIndex: 0,
        hint: '한 나라의 거래가 멈추면 다른 나라도 필요한 물건을 구하기 어려워지는 모습을 생각해 보세요!',
        explanation: '맞아요! 나라들은 무역을 통해 서로 필요한 상품과 화폐를 주고받으며 긴밀하게 의존하고 협력하는 관계가 돼요.',
      },
      {
        id: 'q5',
        type: 'OX 퀴즈',
        prompt: '물건이 부족하거나 살 돈(화폐)이 부족해도 무역은 언제나 제한 없이 이루어질 수 있다.',
        options: ['O (맞아요)', 'X (틀려요)'],
        correctIndex: 1,
        hint: 'STEP 3에서 재고가 없거나 코인이 부족할 때 거래가 되었는지 떠올려 보세요!',
        explanation: '정답(X)이에요! 판매할 상품 재고가 있어야 수출할 수 있고, 구매할 화폐가 있어야 수입할 수 있어요.',
      },
    ],
    [countryA, countryB]
  );

  const [quizState, setQuizState] = useState({});

  const handleChoose = (q, optIdx) => {
    if (quizState[q.id]?.solved) return;
    setQuizState((prev) => ({
      ...prev,
      [q.id]: { selected: optIdx, solved: optIdx === q.correctIndex },
    }));
  };

  const solvedCount = questions.filter((q) => quizState[q.id]?.solved).length;
  const allSolved = solvedCount === questions.length;

  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 5. 학습 퀴즈 및 정리</h2>
        <p>한 페이지에 있는 5개의 퀴즈를 모두 풀고, 오늘 배운 국제무역 내용을 정리해 보아요!</p>
      </div>

      <div className="pastel-card" style={{ marginBottom: 18, padding: '14px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <strong>📝 퀴즈 진행: {solvedCount} / {questions.length} 완료</strong>
          {allSolved && (
            <span className="pill-badge" style={{ background: '#D1FAE5', color: '#065F46' }}>
              🎉 모두 맞혔어요!
            </span>
          )}
        </div>
        <div className="bar-track">
          <div
            className="bar-fill"
            style={{
              width: `${(solvedCount / questions.length) * 100}%`,
              background: 'linear-gradient(90deg, #3b82f6, #10b981)',
            }}
          />
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {questions.map((q, idx) => {
          const st = quizState[q.id];
          const selected = st?.selected ?? null;
          const solved = st?.solved ?? false;

          return (
            <div
              key={q.id}
              className="pastel-card"
              style={{
                borderColor: solved ? '#6EE7B7' : '#e2e8f0',
                background: solved ? '#FAFFFD' : '#ffffff',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="pill-badge">{q.type}</span>
                <strong style={{ fontSize: '0.82rem', color: '#64748b' }}>Q{idx + 1}</strong>
              </div>
              <h3 className="font-display" style={{ margin: '0 0 12px', fontSize: '1.06rem' }}>
                {idx + 1}. {q.prompt}
              </h3>

              <div style={{ display: 'grid', gap: 8 }}>
                {q.options.map((opt, optIdx) => {
                  const isSel = selected === optIdx;
                  const isRight = isSel && optIdx === q.correctIndex;
                  const isWrong = isSel && optIdx !== q.correctIndex;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleChoose(q, optIdx)}
                      className={`quiz-option-btn ${isRight ? 'is-right' : ''} ${
                        isWrong ? 'is-wrong' : ''
                      }`}
                    >
                      <span className="quiz-num">{optIdx + 1}</span>
                      <span style={{ flex: 1, textAlign: 'left' }}>{opt}</span>
                      {isRight && <CheckCircle2 size={18} color="#059669" />}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div
                  className={`feedback-bubble ${solved ? 'is-ok' : 'is-warn'}`}
                  style={{ marginTop: 10, fontSize: '0.86rem' }}
                >
                  {solved ? (
                    <>
                      <strong>🎉 정답!</strong> {q.explanation}
                    </>
                  ) : (
                    <>
                      <HelpCircle size={14} style={{ verticalAlign: 'middle' }} />{' '}
                      <strong>힌트:</strong> {q.hint}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 마지막 3~4문장 핵심 정리 */}
      <div className="pastel-card" style={{ background: '#F0F9FF', borderColor: '#BAE6FD' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <BookOpen size={20} color="#0284C7" />
          <h3 className="font-display" style={{ margin: 0, fontSize: '1.2rem' }}>
            오늘의 국제무역 핵심 정리
          </h3>
        </div>
        <p style={{ margin: 0, fontSize: '0.95rem', color: '#1E293B', lineHeight: 1.75 }}>
          나라마다 자연환경과 자원이 다르기 때문에 잘 생산할 수 있는 상품과 부족한 상품이 서로 다릅니다.
          다른 나라에 상품을 판매하는 것을 <strong>수출</strong>, 다른 나라에서 필요한 상품을 화폐를 주고 사 오는 것을 <strong>수입</strong>이라고 합니다.
          국제무역을 통해 각 나라는 부족한 상품을 채우고 생활을 더욱 풍요롭게 만들 수 있습니다.
          이 과정에서 나라들은 서로 필요한 것을 주고받으며 함께 돕는 <strong>상호의존 관계</strong>를 맺게 됩니다.
        </p>
      </div>

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 결과 분석 다시 보기
        </button>
        <button type="button" className="btn-big btn-primary-pastel" onClick={onRestart}>
          <RotateCcw size={19} /> 새로운 나라로 처음부터 다시하기!
        </button>
      </div>
    </div>
  );
}
