import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { StatCard } from '../components/StatCard';

// ── Timing map (scene-relative frames, sceneDuration = 555 = 18.5s) ─────────
//   Phase 1  fr   0–285  |  3 headline stats  (bilan 2020–2025)
//             title fr 20–50  |  cards at fr 55, 115, 175
//   Phase 2  fr 270–555  |  4 detail stats + closing text
//             label fr 280–305 |  cards at fr 305, 340, 375, 410
//             closing   fr 470–500
//   15-frame crossfade at fr 270–285 (phases blend)
const P1_EXIT  = 270;
const P2_ENTER = 270;

interface Props { sceneDuration: number }

export const Scene6_Stats: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();

  const fadeIn  = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  // Phase envelopes
  const p1O = interpolate(frame, [P1_EXIT, P1_EXIT + 15], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p2O = interpolate(frame, [P2_ENTER, P2_ENTER + 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 1 title
  const t1O = interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const t1Y = interpolate(frame, [20, 50], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 2 section label
  const t2O = interpolate(frame, [P2_ENTER + 10, P2_ENTER + 35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const t2Y = interpolate(frame, [P2_ENTER + 10, P2_ENTER + 35], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Closing text
  const closingO = interpolate(frame, [470, 500], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const closingY = interpolate(frame, [470, 500], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 1 — 3 headline stats  (bilan 2020–2025)
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 52,
          padding: '0 100px',
          opacity: p1O,
          pointerEvents: 'none',
        }}
      >
        {/* Title */}
        <div style={{ opacity: t1O, transform: `translateY(${t1Y}px)`, textAlign: 'center' }}>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 36, fontFamily: 'sans-serif', fontWeight: 400 }}>
            La{' '}
          </span>
          <span style={{ color: '#4FC3F7', fontSize: 36, fontFamily: 'sans-serif', fontWeight: 700 }}>
            Fondation Force
          </span>
          <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 36, fontFamily: 'sans-serif', fontWeight: 400 }}>
            {' '}· 2020–2025
          </span>
        </div>

        {/* 3 headline stat cards */}
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
          <StatCard
            finalValue={31}
            label="projets soutenus"
            color="#4FC3F7"
            delay={55}
          />
          <StatCard
            finalValue={5}
            label="directement investis dans les projets"
            color="#26A69A"
            delay={115}
            prefix="+"
            suffix=" M€"
          />
          <StatCard
            finalValue={100}
            label="des dons affectés aux projets"
            color="#F5C842"
            delay={175}
            suffix="%"
          />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 2 — 4 detail stats + closing
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          padding: '0 60px',
          opacity: p2O,
          pointerEvents: 'none',
        }}
      >
        {/* Section label */}
        <div
          style={{
            opacity: t2O,
            transform: `translateY(${t2Y}px)`,
            color: 'rgba(255,255,255,0.45)',
            fontSize: 14,
            fontFamily: 'sans-serif',
            fontWeight: 600,
            letterSpacing: 5,
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          Impact direct
        </div>

        {/* 4 compact stat cards */}
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          <StatCard
            finalValue={18}
            label="essais cliniques accompagnés"
            color="#4FC3F7"
            delay={305}
            compact
          />
          <StatCard
            finalValue={6}
            label="experts de renommée internationale"
            color="#F5C842"
            delay={340}
            compact
          />
          <StatCard
            finalValue={5}
            label="appels à projets"
            color="#26A69A"
            delay={375}
            compact
          />
          <StatCard
            finalValue={600}
            label="professionnels mobilisés"
            color="#4FC3F7"
            delay={410}
            prefix="+"
            compact
          />
        </div>

        {/* Closing */}
        <div
          style={{
            opacity: closingO,
            transform: `translateY(${closingY}px)`,
            color: 'rgba(255,255,255,0.6)',
            fontSize: 26,
            fontFamily: 'sans-serif',
            fontStyle: 'italic',
            textAlign: 'center',
          }}
        >
          Un impact concret, au service des patients.
        </div>
      </div>

    </AbsoluteFill>
  );
};
