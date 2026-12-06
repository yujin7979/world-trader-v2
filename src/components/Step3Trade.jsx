import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Coins,
  Ship,
  Plane,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { GOODS } from '../data/gameData';
import { CountryFlag, CountryMascot } from './CountryArtwork';

export default function Step3Trade({
  countryA,
  countryB,
  activeGoodIds,
  invA,
  invB,
  moneyA,
  moneyB,
  trades,
  onExecuteTrade,
  onResetTrades,
  onPrev,
  onNext,
}) {
  const [seller, setSeller] = useState('A'); // 'A' or 'B'
  const [goodId, setGoodId] = useState(() => {
    const firstAvailable = activeGoodIds.find((id) => (invA[id] || 0) > 0);
    return firstAvailable || activeGoodIds[0];
  });
  const [qty, setQty] = useState(1);
  const [feedback, setFeedback] = useState(null);
  const [celebrating, setCelebrating] = useState(false);

  const sellerCountry = seller === 'A' ? countryA : countryB;
  const buyerCountry = seller === 'A' ? countryB : countryA;
  const sellerInv = seller === 'A' ? invA : invB;
  const buyerMoney = seller === 'A' ? moneyB : moneyA;

  const selectedGood = GOODS[goodId];
  const sellerStock = sellerInv[goodId] || 0;
  const totalPrice = selectedGood.price * qty;

  const handleSellerChange = (nextSeller) => {
    setSeller(nextSeller);
    const nextInv = nextSeller === 'A' ? invA : invB;
    const first = activeGoodIds.find((id) => (nextInv[id] || 0) > 0) || activeGoodIds[0];
    setGoodId(first);
    setQty(1);
    setFeedback(null);
  };

  const handleTrade = () => {
    if (sellerStock < qty) {
      setFeedback({
        ok: false,
        title: '판매할 상품 재고가 부족해요!',
        msg: `${sellerCountry.name}에 ${selectedGood.name} 재고가 ${sellerStock}개밖에 없어요.`,
      });
      return;
    }

    if (buyerMoney < totalPrice) {
      setFeedback({
        ok: false,
        title: '구매국의 화폐가 부족해요!',
        msg: `${buyerCountry.name}의 남은 화폐(${buyerMoney}코인)가 거래 금액(${totalPrice}코인)보다 적어요. 수량을 줄이거나 ${buyerCountry.name}이 먼저 상품을 수출해 화폐를 벌어 보세요!`,
      });
      return;
    }

    onExecuteTrade({
      seller,
      buyer: seller === 'A' ? 'B' : 'A',
      goodId,
      qty,
      unitPrice: selectedGood.price,
      totalPrice,
    });

    setFeedback({
      ok: true,
      title: '무역 거래가 완료되었어요! 🎉',
      msg: `${sellerCountry.name}은 ${selectedGood.name} ${qty}개를 수출해 +${totalPrice}코인을 벌었고, ${buyerCountry.name}은 ${selectedGood.name} ${qty}개를 수입해 -${totalPrice}코인을 지불했어요.`,
    });
    setCelebrating(true);
    setTimeout(() => setCelebrating(false), 2000);
    setQty(1);
  };

  return (
    <div className="fade-pop">
      <div className="step-intro">
        <h2 className="font-display">STEP 3. 화폐로 국제무역 실행하기</h2>
        <p>
          돈(코인)을 사용해 상품을 사고팔아 보세요. 파는 나라는 <strong>수출</strong>, 사는 나라는{' '}
          <strong>수입</strong>이 됩니다!
        </p>
      </div>

      {/* 양국 현재 보유 현황 */}
      <div className="grid-2" style={{ marginBottom: 18 }}>
        {[
          { code: 'A', c: countryA, inv: invA, money: moneyA },
          { code: 'B', c: countryB, inv: invB, money: moneyB },
        ].map(({ code, c, inv, money }) => (
          <div
            key={code}
            className="pastel-card"
            style={{ background: c.theme.bg, borderColor: c.theme.border }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                marginBottom: 10,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CountryMascot countryId={c.id} size={46} />
                <div>
                  <CountryFlag countryId={c.id} size={22} />{' '}
                  <strong className="font-display" style={{ fontSize: '1.15rem' }}>
                    {code}국 · {c.name}
                  </strong>
                </div>
              </div>
              <span className="money-pill">
                <Coins size={15} /> {money}코인
              </span>
            </div>

            <div style={{ display: 'grid', gap: 6 }}>
              {activeGoodIds.map((gid) => {
                const g = GOODS[gid];
                const cnt = inv[g.id] || 0;
                const isNeeded = cnt === 0;
                return (
                  <div
                    key={g.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '6px 10px',
                      borderRadius: 12,
                      background: cnt > 0 ? '#ffffff' : '#F1F5F9',
                      border: isNeeded ? '1.5px dashed #F43F5E' : '1px solid #E2E8F0',
                    }}
                  >
                    <span style={{ fontWeight: 800, fontSize: '0.86rem' }}>
                      {g.emoji} {g.name}
                    </span>
                    <span style={{ fontSize: '1rem', letterSpacing: 1 }}>
                      {cnt > 0 ? g.emoji.repeat(cnt) : '없음'}{' '}
                      <strong style={{ fontSize: '0.82rem', color: '#475569' }}>({cnt}개)</strong>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 거래 실행 패널 */}
      <div className="pastel-card" style={{ marginBottom: 18, borderColor: '#93C5FD' }}>
        <h3 className="font-display" style={{ margin: '0 0 14px', fontSize: '1.22rem' }}>
          🚢 무역 거래서 작성하기
        </h3>

        <div className="grid-3" style={{ marginBottom: 14 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 800, fontSize: '0.85rem', marginBottom: 6 }}>
              1. 판매국 (수출하는 나라)
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { code: 'A', name: countryA.name },
                { code: 'B', name: countryB.name },
              ].map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleSellerChange(opt.code)}
                  className={`qty-btn ${seller === opt.code ? 'active' : ''}`}
                  style={{ flex: 1 }}
                >
                  {opt.code}국 ({opt.name})
                </button>
              ))}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 6 }}>
              구매국(수입): <strong>{buyerCountry.name}</strong> (보유 {buyerMoney}코인)
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 800, fontSize: '0.85rem', marginBottom: 6 }}>
              2. 거래할 상품 선택
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {activeGoodIds.map((gid) => {
                const g = GOODS[gid];
                const stock = sellerInv[g.id] || 0;
                const active = goodId === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    disabled={stock === 0}
                    onClick={() => {
                      setGoodId(g.id);
                      setQty(1);
                    }}
                    className={`qty-btn ${active ? 'active' : ''}`}
                    style={{ fontSize: '0.82rem', padding: '6px 10px' }}
                  >
                    {g.emoji} {g.name} ({stock})
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 800, fontSize: '0.85rem', marginBottom: 6 }}>
              3. 거래 수량 (1개 {selectedGood.price}코인)
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  disabled={sellerStock < n}
                  onClick={() => setQty(n)}
                  className={`qty-btn ${qty === n ? 'active' : ''}`}
                >
                  {n}개
                </button>
              ))}
            </div>
            <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#1D4ED8', marginTop: 6 }}>
              총 거래 금액: {totalPrice}코인
            </div>
          </div>
        </div>

        {/* 시각적 무역 항로 애니메이션 */}
        {celebrating && (
          <div className="confetti-bar" aria-hidden="true">
            <span>🎉</span>
            <span>🚢</span>
            <span>✨</span>
            <span>🪙</span>
            <span>🎊</span>
          </div>
        )}

        <div className="trade-lane">
          <div style={{ textAlign: 'center', minWidth: 72 }}>
            <CountryMascot countryId={sellerCountry.id} size={48} />
            <div style={{ fontSize: '0.8rem', fontWeight: 800 }}>{sellerCountry.name}</div>
            <div style={{ fontSize: '0.72rem', color: '#0284C7', fontWeight: 700 }}>수출국</div>
          </div>

          <div className="lane-tracks">
            <div className="ship-move-right">
              <Ship size={16} />
              <span>
                {selectedGood.emoji.repeat(qty)} {selectedGood.name} {qty}개 수출 ➔
              </span>
            </div>
            <div className="coin-move-left">
              <span>⬅ 🪙 {totalPrice}코인 지불</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', minWidth: 72 }}>
            <CountryMascot countryId={buyerCountry.id} size={48} />
            <div style={{ fontSize: '0.8rem', fontWeight: 800 }}>{buyerCountry.name}</div>
            <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 700 }}>수입국</div>
          </div>
        </div>

        {/* 거래 미리보기 요약 */}
        <div
          style={{
            background: '#F8FAFC',
            borderRadius: 16,
            padding: 14,
            border: '1.5px solid #E2E8F0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'grid', gap: 4, fontSize: '0.9rem' }}>
            <div>
              <Ship size={15} color="#0284C7" style={{ verticalAlign: 'middle' }} />{' '}
              <strong>{sellerCountry.name} (수출):</strong> {selectedGood.emoji} {selectedGood.name}{' '}
              {qty}개 판매 → 재고 -{qty}개, 화폐{' '}
              <strong style={{ color: '#059669' }}>+{totalPrice}코인</strong>
            </div>
            <div>
              <Plane size={15} color="#059669" style={{ verticalAlign: 'middle' }} />{' '}
              <strong>{buyerCountry.name} (수입):</strong> {selectedGood.emoji} {selectedGood.name}{' '}
              {qty}개 구매 → 재고 +{qty}개, 화폐{' '}
              <strong style={{ color: '#E11D48' }}>-{totalPrice}코인</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn-big btn-success-pastel"
            disabled={sellerStock < qty || sellerStock === 0}
            onClick={handleTrade}
          >
            거래 실행하기!
          </button>
        </div>

        {feedback && (
          <div
            className={`feedback-bubble ${feedback.ok ? 'is-ok' : 'is-warn'}`}
            style={{ marginTop: 12 }}
          >
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
              {feedback.ok ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
              {feedback.title}
            </strong>
            <span>{feedback.msg}</span>
          </div>
        )}
      </div>

      {/* 거래 기록 로그 */}
      {trades.length > 0 && (
        <div className="pastel-card" style={{ background: '#F8FAFC', marginBottom: 18 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <strong className="font-display" style={{ fontSize: '1.12rem' }}>
              📜 완료된 무역 거래 기록 ({trades.length}건)
            </strong>
            <button type="button" className="btn-soft btn-sm" onClick={onResetTrades}>
              <RotateCcw size={14} /> 거래 초기화
            </button>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {trades.map((t, idx) => {
              const sName = t.seller === 'A' ? countryA.name : countryB.name;
              const bName = t.buyer === 'A' ? countryA.name : countryB.name;
              const g = GOODS[t.goodId];
              return (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #E2E8F0',
                    borderRadius: 12,
                    padding: '9px 12px',
                    fontSize: '0.88rem',
                  }}
                >
                  <strong>#{idx + 1}</strong> {sName}(수출: {g.emoji} {g.name} {t.qty}개, +
                  {t.totalPrice}코인) ➔ {bName}(수입: {g.emoji} {g.name} {t.qty}개, -
                  {t.totalPrice}코인)
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="step-footer-between">
        <button type="button" className="btn-big btn-soft" onClick={onPrev}>
          <ArrowLeft size={19} /> 시장 다시 보기
        </button>
        <button
          type="button"
          className="btn-big btn-primary-pastel"
          disabled={trades.length === 0}
          onClick={onNext}
        >
          {trades.length > 0
            ? 'STEP 4. 두 나라 무역 결과 분석하기!'
            : '먼저 1건 이상 수출·수입 거래를 해 보세요!'}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
