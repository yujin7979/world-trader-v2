import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Coins, Ship, Plane, HeartHandshake } from 'lucide-react';
import { GOODS } from '../data/gameData';
import { CountryFlag, CountryMascot } from './CountryArtwork';

function renderGoodsSummary(invMap) {
  const entries = Object.entries(invMap).filter(([, qty]) => qty > 0);
  if (entries.length === 0) return <span style={{ color: '#94a3b8' }}>없음</span>;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {entries.map(([gid, qty]) => (
        <span key={gid} className="bag-pill" style={{ background: GOODS[gid].bg }}>
          <span>{GOODS[gid].emoji.repeat(Math.min(qty, 5))}</span>
          <span>
            {GOODS[gid].name} {qty}개
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Step4Analyze({
  countryA,
  countryB,
  initInvA,
  initInvB,
  invA,
  invB,
  moneyA,
  moneyB,
  trades,
  onPrev,
  onNext,
}) {
  const [notes, setNotes] = useState({});

  const calcStats = (code) => {
    const exported = {};
    const imported = {};
    let exportMoney = 0;
    let importMoney = 0;

    trades.forEach((t) => {
      if (t.seller === code) {
        exported[t.goodId] = (exported[t.goodId] || 0) + t.qty;
        exportMoney += t.totalPrice;
      }
      if (t.buyer === code) {
        imported[t.goodId] = (imported[t.goodId] || 0) + t.qty;
        importMoney += t.totalPrice;
      }
    });

    return { exported, imported, exportMoney, importMoney };
  };

  const statA = calcStats('A');
  const statB = calcStats('B');

  const maxMoney = Math.max(countryA.initialMoney, moneyA, countryB.initialMoney, moneyB, 100);
  const countTypes = (inv) => Object.values(inv).filter((q) => q > 0).length;
  const typesBeforeA = countTypes(initInvA);
  const typesAfterA = countTypes(invA);
  const typesBeforeB = countTypes(initInvB);
  const typesAfterB = countTypes(invB);

  const questions = [
    '왜 다른 나라와 상품을 거래했을까요?',
    '무역을 통해 우리나라에 부족한 상품을 어떻게 얻었나요?',
    '두 나라가 서로 어떤 영향을 주고받았나요?',
    '무역을 통해 두 나라에 어떤 이점이 생겼나요?',
    '무역을 하지 않았을 때와 했을 때 어떤 차이가 있었나요?',
  ];

  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 4. 두 나라 무역 결과 분석</h2>
        <p>
          {countryA.name}과 {countryB.name}의 무역 전후 상품과 화폐 변화를 함께 비교해 보아요!
        </p>
      </div>

      {/* 두 나라 종합 비교표 */}
      <div className="pastel-card" style={{ marginBottom: 18, overflowX: 'auto' }}>
        <table className="compare-table">
          <thead>
            <tr>
              <th style={{ width: '18%' }}>비교 항목</th>
              <th style={{ width: '41%', background: countryA.theme.bg }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CountryFlag countryId={countryA.id} size={22} />
                  <span>A국 · {countryA.name}</span>
                </div>
              </th>
              <th style={{ width: '41%', background: countryB.theme.bg }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CountryFlag countryId={countryB.id} size={22} />
                  <span>B국 · {countryB.name}</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>처음 보유 상품·화폐</th>
              <td>
                {renderGoodsSummary(initInvA)}
                <div style={{ marginTop: 6, fontWeight: 700, color: '#92400E' }}>
                  🪙 {countryA.initialMoney}코인
                </div>
              </td>
              <td>
                {renderGoodsSummary(initInvB)}
                <div style={{ marginTop: 6, fontWeight: 700, color: '#075985' }}>
                  🪙 {countryB.initialMoney}코인
                </div>
              </td>
            </tr>
            <tr>
              <th>
                <Ship size={14} color="#0284C7" style={{ verticalAlign: 'middle' }} /> 수출 상품·금액
              </th>
              <td>
                {renderGoodsSummary(statA.exported)}
                <div style={{ marginTop: 4, fontWeight: 800, color: '#059669' }}>
                  +{statA.exportMoney}코인
                </div>
              </td>
              <td>
                {renderGoodsSummary(statB.exported)}
                <div style={{ marginTop: 4, fontWeight: 800, color: '#059669' }}>
                  +{statB.exportMoney}코인
                </div>
              </td>
            </tr>
            <tr>
              <th>
                <Plane size={14} color="#059669" style={{ verticalAlign: 'middle' }} /> 수입 상품·금액
              </th>
              <td>
                {renderGoodsSummary(statA.imported)}
                <div style={{ marginTop: 4, fontWeight: 800, color: '#E11D48' }}>
                  -{statA.importMoney}코인
                </div>
              </td>
              <td>
                {renderGoodsSummary(statB.imported)}
                <div style={{ marginTop: 4, fontWeight: 800, color: '#E11D48' }}>
                  -{statB.importMoney}코인
                </div>
              </td>
            </tr>
            <tr>
              <th>최종 보유 상품</th>
              <td style={{ background: '#FFFDF7' }}>{renderGoodsSummary(invA)}</td>
              <td style={{ background: '#F8FAFF' }}>{renderGoodsSummary(invB)}</td>
            </tr>
            <tr>
              <th>최종 보유 화폐</th>
              <td>
                <span className="money-pill">
                  <Coins size={15} /> {moneyA}코인 (
                  {moneyA - countryA.initialMoney >= 0
                    ? `+${moneyA - countryA.initialMoney}`
                    : moneyA - countryA.initialMoney}
                  )
                </span>
              </td>
              <td>
                <span className="money-pill">
                  <Coins size={15} /> {moneyB}코인 (
                  {moneyB - countryB.initialMoney >= 0
                    ? `+${moneyB - countryB.initialMoney}`
                    : moneyB - countryB.initialMoney}
                  )
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 화폐 변화 그래프 & 상호의존 카드 */}
      <div className="grid-2" style={{ marginBottom: 18 }}>
        <div className="pastel-card">
          <h3 className="font-display" style={{ margin: '0 0 12px', fontSize: '1.15rem' }}>
            📊 무역 전후 보유 화폐 비교
          </h3>
          <div style={{ display: 'grid', gap: 14 }}>
            {[
              { name: countryA.name, before: countryA.initialMoney, after: moneyA, color: '#F59E0B' },
              { name: countryB.name, before: countryB.initialMoney, after: moneyB, color: '#0EA5E9' },
            ].map((item) => (
              <div key={item.name}>
                <strong style={{ fontSize: '0.9rem' }}>{item.name}</strong>
                <div style={{ display: 'grid', gap: 6, marginTop: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 48, fontSize: '0.78rem', color: '#64748b' }}>무역 전</span>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{ width: `${(item.before / maxMoney) * 100}%`, background: '#CBD5E1' }}
                      />
                    </div>
                    <span style={{ width: 58, fontSize: '0.8rem', fontWeight: 700 }}>{item.before}코인</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 48, fontSize: '0.78rem', fontWeight: 700 }}>무역 후</span>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{ width: `${(item.after / maxMoney) * 100}%`, background: item.color }}
                      />
                    </div>
                    <span style={{ width: 58, fontSize: '0.8rem', fontWeight: 800 }}>{item.after}코인</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pastel-card" style={{ background: '#FFFDF7', borderColor: '#FDE68A' }}>
          <h3 className="font-display" style={{ margin: '0 0 12px', fontSize: '1.15rem' }}>
            🧺 무역 전후 보유 상품 종류 &amp; 상호의존
          </h3>

          <div style={{ display: 'grid', gap: 10, marginBottom: 14 }}>
            {[
              { name: countryA.name, before: typesBeforeA, after: typesAfterA, color: '#F59E0B' },
              { name: countryB.name, before: typesBeforeB, after: typesAfterB, color: '#0EA5E9' },
            ].map((item) => (
              <div key={item.name}>
                <div style={{ fontSize: '0.86rem', fontWeight: 700, marginBottom: 4 }}>
                  {item.name}: {item.before}가지 ➔ <strong style={{ color: '#059669' }}>{item.after}가지</strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${(item.after / 3) * 100}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="visual-flow-box">
            <div style={{ textAlign: 'center' }}>
              <CountryMascot countryId={countryA.id} size={48} />
              <div style={{ fontWeight: 800, fontSize: '0.84rem' }}>{countryA.name}</div>
            </div>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <HeartHandshake size={26} color="#EC4899" />
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginTop: 4 }}>
                상품과 화폐를 주고받으며<br />서로 돕는 <strong>상호의존 관계</strong>!
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <CountryMascot countryId={countryB.id} size={48} />
              <div style={{ fontWeight: 800, fontSize: '0.84rem' }}>{countryB.name}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 6학년 탐구 질문 5가지 */}
      <div className="pastel-card" style={{ background: '#F8FAFC' }}>
        <h3 className="font-display" style={{ margin: '0 0 10px', fontSize: '1.18rem' }}>
          💬 무역 결과를 보며 생각해 보아요
        </h3>
        <div style={{ display: 'grid', gap: 10 }}>
          {questions.map((q, i) => (
            <div key={i} style={{ background: '#ffffff', padding: 12, borderRadius: 14, border: '1px solid #E2E8F0' }}>
              <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 6 }}>
                {i + 1}. {q}
              </div>
              <input
                type="text"
                placeholder="내 생각을 간단히 적어 보세요..."
                value={notes[i] || ''}
                onChange={(e) => setNotes({ ...notes, [i]: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: '1.5px solid #CBD5E1',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 거래 더 해보기
        </button>
        <button type="button" className="btn-big btn-primary-pastel" onClick={onNext}>
          STEP 5. 학습 퀴즈 및 정리하기 <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
