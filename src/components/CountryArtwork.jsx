import React from 'react';

export function CountryFlag({ countryId, size = 40 }) {
  const flags = {
    sun: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
        <rect y="30" width="64" height="16" rx="4" fill="#FDE68A" />
        <circle cx="32" cy="21" r="10" fill="#F59E0B" />
      </svg>
    ),
    snow: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
        <path d="M0 34 Q16 26 32 34 T64 34 L64 46 L0 46 Z" fill="#FFFFFF" />
        <text x="32" y="25" textAnchor="middle" fontSize="18">❄️</text>
      </svg>
    ),
    sea: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="2" />
        <path d="M0 28 Q16 20 32 28 T64 28 L64 46 L0 46 Z" fill="#2DD4BF" />
        <circle cx="48" cy="13" r="6" fill="#FDE047" />
      </svg>
    ),
    forest: (
      <svg width={size} height={size * 0.72} viewBox="0 0 64 46" aria-hidden="true">
        <rect width="64" height="46" rx="8" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
        <polygon points="32,8 20,30 44,30" fill="#16A34A" />
        <rect x="29" y="30" width="6" height="8" fill="#92400E" />
      </svg>
    ),
  };
  return flags[countryId] || flags.sun;
}

export function CountryMascot({ countryId, size = 58 }) {
  const mascots = {
    sun: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#FEF3C7" />
        <circle cx="40" cy="40" r="24" fill="#FBBF24" />
        <circle cx="32" cy="37" r="3.2" fill="#451A03" />
        <circle cx="48" cy="37" r="3.2" fill="#451A03" />
        <path d="M34 45 Q40 51 46 45" stroke="#451A03" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </svg>
    ),
    snow: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#E0F2FE" />
        <circle cx="40" cy="43" r="22" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
        <rect x="26" y="16" width="28" height="10" rx="5" fill="#38BDF8" />
        <circle cx="33" cy="40" r="3" fill="#0F172A" />
        <circle cx="47" cy="40" r="3" fill="#0F172A" />
        <path d="M34 50 Q40 54 46 50" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    sea: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#CCFBF1" />
        <ellipse cx="40" cy="43" rx="23" ry="19" fill="#2DD4BF" />
        <ellipse cx="40" cy="47" rx="14" ry="11" fill="#F0FDFA" />
        <circle cx="32" cy="38" r="3" fill="#0F172A" />
        <circle cx="48" cy="38" r="3" fill="#0F172A" />
        <path d="M35 46 Q40 50 45 46" stroke="#0F172A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    forest: (
      <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#DCFCE7" />
        <circle cx="40" cy="43" r="21" fill="#4ADE80" />
        <circle cx="33" cy="40" r="3" fill="#14532D" />
        <circle cx="47" cy="40" r="3" fill="#14532D" />
        <path d="M35 48 Q40 52 45 48" stroke="#14532D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  };
  return mascots[countryId] || mascots.sun;
}

export function CountryLandscape({ countryId }) {
  const scenes = {
    sun: (
      <svg viewBox="0 0 320 84" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="84" rx="14" fill="#FEF9C3" />
        <circle cx="268" cy="24" r="16" fill="#FBBF24" />
        <path d="M0 64 Q80 44 160 64 T320 60 L320 84 L0 84 Z" fill="#86EFAC" />
        <text x="48" y="60" fontSize="22">🌾</text>
        <text x="145" y="64" fontSize="22">🍎</text>
        <text x="230" y="62" fontSize="20">🌻</text>
      </svg>
    ),
    snow: (
      <svg viewBox="0 0 320 84" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="84" rx="14" fill="#E0F2FE" />
        <polygon points="60,72 115,20 170,72" fill="#BAE6FD" />
        <polygon points="150,72 215,16 280,72" fill="#7DD3FC" />
        <path d="M0 64 Q160 54 320 64 L320 84 L0 84 Z" fill="#FFFFFF" />
        <text x="48" y="34" fontSize="16">❄️</text>
        <text x="150" y="64" fontSize="22">🏭</text>
        <text x="235" y="64" fontSize="20">👕</text>
      </svg>
    ),
    sea: (
      <svg viewBox="0 0 320 84" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="84" rx="14" fill="#E0F2FE" />
        <circle cx="62" cy="24" r="14" fill="#FDE047" />
        <path d="M0 52 Q80 42 160 52 T320 52 L320 84 L0 84 Z" fill="#2DD4BF" />
        <text x="145" y="48" fontSize="24">⛵</text>
        <text x="230" y="70" fontSize="20">🐟</text>
      </svg>
    ),
    forest: (
      <svg viewBox="0 0 320 84" className="landscape-svg" aria-hidden="true">
        <rect width="320" height="84" rx="14" fill="#DCFCE7" />
        <path d="M0 62 Q160 48 320 62 L320 84 L0 84 Z" fill="#86EFAC" />
        <text x="48" y="58" fontSize="24">🌲</text>
        <text x="130" y="62" fontSize="22">🪵</text>
        <text x="220" y="58" fontSize="24">🌳</text>
      </svg>
    ),
  };
  return scenes[countryId] || scenes.sun;
}
