import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { AnimatedLine, HighlightText, SectionLabel } from '../components/CinematicText';

// ── Named individuals — edit only these two constants to change the on-screen credit ──
const PRESIDENT_NAME = 'Jean Sibilia';
const PRESIDENT_ROLE = 'président de la Fondation Force';
const DELEGATE_NAME  = 'Lilla Merabet';
const DELEGATE_ROLE  = 'déléguée générale';
// ──────────────────────────────────────────────────────────────────────────────────────

// Six collective health themes — no individual project is highlighted
const THEMES = [
  'Diagnostiquer plus tôt',
  'Mieux traiter',
  'Prévenir les risques',
  'Accompagner les parcours de soin',
  'Structurer la donnée médicale',
  'Accélérer le passage vers le patient',
];

// CapCut image placeholders — replace these rectangles with your images in CapCut
const PLACEHOLDERS = [
  'Trophées Force 2026',
  'Projets diagnostic',
  'Projets traitement',
  'Projets prévention',
  'Projets parcours de soin',
  'Projets santé numérique',
  'Lauréats 2022–2025',
  'Lauréats 2026',
];

// Set to true only when building a guide frame for CapCut alignment
const SHOW_PLACEHOLDER_LABELS = false;

// ── Internal timing constants (all values are scene-relative frames) ─────────
//   Phase 1 — intro text:    fr  15 → 185
//   Phase 2 — theme cards:   fr 185 → 425
//   Phase 3 — CapCut grid:   fr 425 → 520
//   Phase 4 — credit:        fr 510 → 660
const CARD_BASE    = 185;   // scene frame when first theme card appears
const CARD_STEP    = 40;    // frames between each card start
const GRID_START   = 425;   // scene frame when image mosaic appears
const GRID_END     = 520;   // scene frame when mosaic fully fades out
const CREDIT_START = 510;   // scene frame when credit begins fading in
// ─────────────────────────────────────────────────────────────────────────────

interface Props { sceneDuration: number }

export const Scene6b_Impact: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();

  const fadeIn  = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  // ── Phase 1 — textPhaseO drives the whole intro block's exit ────────────
  // Individual line animations are handled by AnimatedLine / SectionLabel.
  const textPhaseO = interpolate(frame, [170, 185], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // ── Phase 3 helpers ─────────────────────────────────────────────────────
  const gridInO  = interpolate(frame, [GRID_START, GRID_START + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gridOutO = interpolate(frame, [GRID_END - 15, GRID_END], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gridOpacity = gridInO * gridOutO;

  // ── Phase 4 helpers ─────────────────────────────────────────────────────
  const creditWrapO = interpolate(frame, [CREDIT_START, CREDIT_START + 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const creditL1O   = interpolate(frame, [CREDIT_START + 15, CREDIT_START + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const creditL2O   = interpolate(frame, [CREDIT_START + 35, CREDIT_START + 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const creditL3O   = interpolate(frame, [CREDIT_START + 55, CREDIT_START + 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 1 — Intro text (cinematic typography)
          fr 15 → 185  |  textPhaseO drives the exit fade at 170–185
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 180px',
          opacity: textPhaseO,
          pointerEvents: 'none',
        }}
      >
        <SectionLabel delay={15}>Les Trophées Force</SectionLabel>

        <div style={{ height: 46 }} />

        {/* "Depuis 2022," — lighter, sets the date before the declaration */}
        <AnimatedLine
          delay={35}
          duration={26}
          style={{ color: 'rgba(255,255,255,0.7)', fontSize: 38, fontWeight: 500 }}
        >
          Depuis 2022,
        </AnimatedLine>

        <div style={{ height: 8 }} />

        {/* Main declaration — "Trophées Force" keyword brightens */}
        <AnimatedLine
          delay={55}
          duration={28}
          style={{ color: '#FFFFFF', fontSize: 50, fontWeight: 700 }}
        >
          les{' '}
          <HighlightText delay={76}>Trophées Force</HighlightText>
          {' '}révèlent
        </AnimatedLine>

        <div style={{ height: 8 }} />

        <AnimatedLine
          delay={78}
          duration={28}
          style={{ color: '#FFFFFF', fontSize: 50, fontWeight: 700 }}
        >
          une génération de projets
        </AnimatedLine>

        <div style={{ height: 40 }} />

        {/* Supporting text — smaller, muted, reads as the consequence */}
        <AnimatedLine
          delay={108}
          duration={26}
          style={{ color: 'rgba(255,255,255,0.6)', fontSize: 30, fontWeight: 400 }}
        >
          qui transforment l'innovation
        </AnimatedLine>

        <div style={{ height: 8 }} />

        <AnimatedLine
          delay={128}
          duration={26}
          style={{ color: 'rgba(255,255,255,0.6)', fontSize: 30, fontWeight: 400 }}
        >
          en{' '}
          <HighlightText delay={148}>solutions concrètes</HighlightText>
          {' '}pour les{' '}
          <HighlightText delay={155}>patients.</HighlightText>
        </AnimatedLine>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 2 — Six collective health theme cards
          Fast montage, each theme equally weighted
      ══════════════════════════════════════════════════════════════════ */}
      {THEMES.map((theme, i) => {
        const start    = CARD_BASE + i * CARD_STEP;
        const next     = CARD_BASE + (i + 1) * CARD_STEP;
        const isLast   = i === THEMES.length - 1;

        const cardInO  = interpolate(frame, [start, start + 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const cardInY  = interpolate(frame, [start, start + 18], [28, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const cardOutO = isLast
          ? interpolate(frame, [GRID_START - 15, GRID_START], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          : interpolate(frame, [next - 8, next + 8], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: cardInO * cardOutO,
              transform: `translateY(${cardInY}px)`,
              pointerEvents: 'none',
            }}
          >
            {/* Axis counter — de-emphasised, all equal */}
            <div
              style={{
                color: 'rgba(255,255,255,0.35)',
                fontSize: 13,
                fontFamily: 'sans-serif',
                fontWeight: 700,
                letterSpacing: 5,
                textTransform: 'uppercase',
                marginBottom: 22,
              }}
            >
              Axe {i + 1} / {THEMES.length}
            </div>

            {/* Theme headline */}
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 72,
                fontWeight: 700,
                fontFamily: 'sans-serif',
                textAlign: 'center',
                lineHeight: 1.12,
                maxWidth: 1300,
              }}
            >
              {theme}
            </div>

            {/* Cyan accent line */}
            <div
              style={{
                width: 56,
                height: 3,
                backgroundColor: '#4FC3F7',
                borderRadius: 2,
                marginTop: 30,
                opacity: 0.65,
              }}
            />
          </div>
        );
      })}

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 3 — CapCut image mosaic (8 placeholders, 4 × 2 grid)
          Replace each dashed rectangle with your image in CapCut.
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          padding: '44px 56px 56px',
          gap: 8,
          opacity: gridOpacity,
          pointerEvents: 'none',
        }}
      >
        {/* Grid header — hidden in final render; set SHOW_PLACEHOLDER_LABELS=true for CapCut alignment */}
        {SHOW_PLACEHOLDER_LABELS && (
          <div
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: 13,
              fontFamily: 'sans-serif',
              fontWeight: 600,
              letterSpacing: 5,
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: 10,
            }}
          >
            Un écosystème de projets · Trophées Force 2022–2026
          </div>
        )}

        {/* 4 × 2 image grid */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)',
            gap: 10,
          }}
        >
          {PLACEHOLDERS.map((label, i) => (
            <div
              key={i}
              style={{
                backgroundColor: 'rgba(79, 195, 247, 0.05)',
                border: '1.5px dashed rgba(79, 195, 247, 0.30)',
                borderRadius: 10,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              {SHOW_PLACEHOLDER_LABELS && (
                <div
                  style={{
                    color: 'rgba(79, 195, 247, 0.55)',
                    fontSize: 11,
                    fontFamily: 'sans-serif',
                    fontWeight: 700,
                    letterSpacing: 4,
                    textTransform: 'uppercase',
                  }}
                >
                  CapCut
                </div>
              )}
              {SHOW_PLACEHOLDER_LABELS && (
                <div
                  style={{
                    color: 'rgba(255,255,255,0.45)',
                    fontSize: 15,
                    fontFamily: 'sans-serif',
                    fontWeight: 500,
                    textAlign: 'center',
                    lineHeight: 1.35,
                    padding: '0 16px',
                  }}
                >
                  {label}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 4 — Credit
          To change names: edit PRESIDENT_NAME / DELEGATE_NAME at the top.
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 200px',
          gap: 8,
          opacity: creditWrapO,
          pointerEvents: 'none',
        }}
      >
        <div style={{ opacity: creditL1O, textAlign: 'center', lineHeight: 1.65 }}>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 26, fontFamily: 'sans-serif', fontWeight: 300 }}>
            Avec la vision de{' '}
          </span>
          <span style={{ color: '#FFFFFF', fontSize: 26, fontFamily: 'sans-serif', fontWeight: 600 }}>
            {PRESIDENT_NAME}
          </span>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 26, fontFamily: 'sans-serif', fontWeight: 300 }}>
            , {PRESIDENT_ROLE},
          </span>
        </div>

        <div style={{ opacity: creditL2O, textAlign: 'center', lineHeight: 1.65 }}>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 26, fontFamily: 'sans-serif', fontWeight: 300 }}>
            {"et l'engagement de "}
          </span>
          <span style={{ color: '#FFFFFF', fontSize: 26, fontFamily: 'sans-serif', fontWeight: 600 }}>
            {DELEGATE_NAME}
          </span>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 26, fontFamily: 'sans-serif', fontWeight: 300 }}>
            , {DELEGATE_ROLE},
          </span>
        </div>

        <div
          style={{
            opacity: creditL3O,
            color: 'rgba(255,255,255,0.6)',
            fontSize: 26,
            fontFamily: 'sans-serif',
            fontWeight: 300,
            fontStyle: 'italic',
            textAlign: 'center',
            marginTop: 14,
          }}
        >
          cette aventure collective continue.
        </div>
      </div>

    </AbsoluteFill>
  );
};
