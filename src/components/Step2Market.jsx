import React from 'react';
import { ArrowLeft, ArrowRight, Coins, AlertTriangle } from 'lucide-react';
import { GOODS } from '../data/gameData';
import { CountryFlag, CountryMascot } from './CountryArtwork';

function MarketCountryCard({ label, country, activeGoodIds, inventory, money, neededGoodId }) {
  return (
    <div
      className="pastel-card"
      style={{ background: country.theme.bg, borderColor: country.theme.border }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          marginBottom: 14,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <CountryMascot countryId={country.id} size={54} />
          <div>
            <span className="pill-badge" style={{ background: '#ffffff' }}>
              {label}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
              <CountryFlag countryId={country.id} size={26} />
              <h3 className="font-display" style={{ margin: 0, fontSize: '1.3rem' }}>
                {country.name}
              </h3>
            </div>
          </div>
        </div>
        <span className="money-pill">
          <Coins size={16} /> 보유 화폐: {money}코인
        </span>
      </div>

      <div style={{ display: 'grid', gap: 10 }}>
        {activeGoodIds.map((gid) => {
          const item = GOODS[gid];
          const stockQty = inventory[gid] || 0;
          const isNeeded = gid === neededGoodId;
          const isCommon = gid === 'rice';

          return (
            <div key={gid} className="good-row-card">
              <div className="good-emoji-box" style={{ background: item.bg }}>
                {item.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 6,
                    flexWrap: 'wrap',
                  }}
                >
                  <strong>
                    {item.name}{' '}
                    <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
                      (1개 {item.price}코인)
                    </span>
                  </strong>
                  {isNeeded ? (
                    <span
                      className="pill-badge"
                      style={{ background: '#FFE4E6', color: '#BE123C' }}
                    >
                      <AlertTriangle size={12} /> 없는 상품 (수입 필요)
                    </span>
                  ) : isCommon ? (
                    <span className="pill-badge" style={{ background: '#F1F5F9', color: '#475569' }}>
                      공통 상품
                    </span>
                  ) : (
                    <span className="pill-badge" style={{ background: '#D1FAE5', color: '#065F46' }}>
                      우리나라 특산품
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.86rem', color: '#475569', marginTop: 4 }}>
                  생산량·보유량:{' '}
                  <strong style={{ color: stockQty === 0 ? '#E11D48' : '#0F172A' }}>
                    {stockQty}개
                  </strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Step2Market({
  countryA,
  countryB,
  activeGoodIds,
  invA,
  invB,
  moneyA,
  moneyB,
  onPrev,
  onNext,
}) {
  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 2. 상품 생산 및 시장 소개</h2>
        <p>
          두 나라가 생산하는 <strong>3가지 상품</strong>(공통 상품 1개 + 서로 다른 특산품 2개)과 가격을 확인해요!
        </p>
      </div>

      <div className="pastel-card" style={{ marginBottom: 16, background: '#F8FAFC' }}>
        <strong style={{ display: 'block', marginBottom: 8, fontSize: '0.95rem' }}>
          🏷️ 이번 무역 시장 상품 가격표 (모두 1개당 10코인으로 쉬워요!)
        </strong>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {activeGoodIds.map((gid) => {
            const g = GOODS[gid];
            return (
              <span
                key={g.id}
                className="bag-pill"
                style={{ background: g.bg, border: `1px solid ${g.border}` }}
              >
                {g.emoji} {g.name}: {g.price}코인
              </span>
            );
          })}
        </div>
      </div>

      <div className="grid-2">
        <MarketCountryCard
          label="A국"
          country={countryA}
          activeGoodIds={activeGoodIds}
          inventory={invA}
          money={moneyA}
          neededGoodId={countryB.specialtyId}
        />
        <MarketCountryCard
          label="B국"
          country={countryB}
          activeGoodIds={activeGoodIds}
          inventory={invB}
          money={moneyB}
          neededGoodId={countryA.specialtyId}
        />
      </div>

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 나라 다시 고르기
        </button>
        <button type="button" className="btn-big btn-primary-pastel" onClick={onNext}>
          STEP 3. 화폐로 수출·수입 거래하기! <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
