import React from 'react';
import { ArrowRight, Check, Coins } from 'lucide-react';
import { COUNTRIES, GOODS } from '../data/gameData';
import { CountryFlag, CountryMascot, CountryLandscape } from './CountryArtwork';

function CountryPickPanel({ title, badge, selectedId, disabledId, onSelect }) {
  return (
    <div className="pastel-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <span className="pill-badge">{badge}</span>
        <h3 className="font-display" style={{ margin: 0, fontSize: '1.25rem' }}>
          {title}
        </h3>
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        {COUNTRIES.map((c) => {
          const isSelected = c.id === selectedId;
          const isDisabled = c.id === disabledId;
          const spec = GOODS[c.specialtyId];

          return (
            <button
              key={c.id}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelect(c.id)}
              className="country-pick-card"
              style={{
                background: isSelected ? c.theme.bg : '#ffffff',
                borderColor: isSelected ? c.theme.accent : '#e2e8f0',
              }}
            >
              {isSelected && (
                <span className="selected-check" style={{ background: c.theme.accent }}>
                  <Check size={14} color="#fff" strokeWidth={3} />
                </span>
              )}

              <CountryLandscape countryId={c.id} />

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CountryMascot countryId={c.id} size={52} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <CountryFlag countryId={c.id} size={26} />
                    <strong className="font-display" style={{ fontSize: '1.16rem' }}>
                      {c.name}
                    </strong>
                    <span className="money-pill" style={{ fontSize: '0.76rem', padding: '2px 8px' }}>
                      <Coins size={12} /> {c.initialMoney}코인
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: 4 }}>
                    {c.tagline}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <span className="bag-pill" style={{ background: GOODS.rice.bg, fontSize: '0.78rem' }}>
                  🌾 쌀 {c.commonRice}개 (공통)
                </span>
                <span className="bag-pill" style={{ background: spec.bg, fontSize: '0.78rem' }}>
                  {spec.emoji} {spec.name} {c.specialtyQty}개 (특산품)
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Step1Select({
  countryAId,
  countryBId,
  onSelectA,
  onSelectB,
  onNext,
}) {
  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 1. 두 나라 선택 및 소개</h2>
        <p>무역을 진행할 두 나라(A국과 B국)를 골라 보세요. 각 나라마다 잘 만드는 상품이 달라요!</p>
      </div>

      <div className="grid-2">
        <CountryPickPanel
          badge="A국"
          title="첫 번째 나라 선택"
          selectedId={countryAId}
          disabledId={countryBId}
          onSelect={onSelectA}
        />
        <CountryPickPanel
          badge="B국"
          title="두 번째 나라 선택"
          selectedId={countryBId}
          disabledId={countryAId}
          onSelect={onSelectB}
        />
      </div>

      <div className="step-footer-center">
        <button type="button" className="btn-big btn-primary-pastel" onClick={onNext}>
          STEP 2. 상품 생산 및 시장 확인하기 <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
