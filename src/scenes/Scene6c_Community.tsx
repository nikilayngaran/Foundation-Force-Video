import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

// ── Word montage content ─────────────────────────────────────────────────────
const WORDS = [
  { prefix: 'des',    word: 'équipes',            cyan: false },
  { prefix: 'des',    word: 'événements',          cyan: false },
  { prefix: 'des',    word: 'formations',          cyan: false },
  { prefix: 'des',    word: 'rencontres',          cyan: false },
  { prefix: 'des',    word: 'partenariats',        cyan: false },
  { prefix: 'et une', word: 'énergie collective',  cyan: true  },
];

// ── CapCut placeholder labels (7 clips, replace in CapCut after render) ──────
const PLACEHOLDERS = [
  'CAPCUT: équipe',
  'CAPCUT: événement',
  'CAPCUT: formation',
  'CAPCUT: rencontre',
  'CAPCUT: partenariat',
  'CAPCUT: coulisses',
  'CAPCUT: énergie collective',
];

// Set to true only when building a guide frame for CapCut alignment
const SHOW_PLACEHOLDER_LABELS = false;

// ── Internal timing constants (all values are scene-relative frames) ─────────
//   Phase 1 — intro text:   fr  15 →  80
//   Phase 2 — word montage: fr  80 → 295  (6 words × WORD_STEP)
//   Phase 3 — CapCut grid:  fr 295 → 520  (7 cells, staggered spring)
//   Phase 4 — closing text: fr 515 → 720
const WORD_BASE    = 80;   // scene frame of first word
const WORD_STEP    = 35;   // frames between each word start
const GRID_START   = 295;  // first grid cell springs in
const CELL_DELAY   = 12;   // frames between each cell appearance
const CLOSE_START  = 515;  // closing lines begin
// ─────────────────────────────────────────────────────────────────────────────

interface Props { sceneDuration: number }

export const Scene6c_Community: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn  = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  // ── Phase 1 — intro fade helpers ────────────────────────────────────────
  const introPhaseO = interpolate(frame, [65, 80], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const introLabelO = interpolate(frame, [15, 38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const introLabelY = interpolate(frame, [15, 38], [18, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const introMainO  = interpolate(frame, [32, 58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const introMainY  = interpolate(frame, [32, 58], [24, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // ── Phase 3 — grid fade helpers ─────────────────────────────────────────
  const gridInO  = interpolate(frame, [GRID_START, GRID_START + 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gridOutO = interpolate(frame, [505, 520], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gridOpacity = gridInO * gridOutO;

  // ── Phase 4 — closing text helpers ──────────────────────────────────────
  const cl1O = interpolate(frame, [CLOSE_START,      CLOSE_START + 28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cl1Y = interpolate(frame, [CLOSE_START,      CLOSE_START + 28], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cl2O = interpolate(frame, [CLOSE_START + 28, CLOSE_START + 56], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cl2Y = interpolate(frame, [CLOSE_START + 28, CLOSE_START + 56], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 1 — "Fondation Force, c'est aussi…"
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          opacity: introPhaseO,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            opacity: introLabelO,
            transform: `translateY(${introLabelY}px)`,
            color: 'rgba(255,255,255,0.45)',
            fontSize: 15,
            fontFamily: 'sans-serif',
            fontWeight: 600,
            letterSpacing: 6,
            textTransform: 'uppercase',
          }}
        >
          La communauté Force
        </div>
        <div
          style={{
            opacity: introMainO,
            transform: `translateY(${introMainY}px)`,
            color: '#FFFFFF',
            fontSize: 52,
            fontWeight: 600,
            fontFamily: 'sans-serif',
            textAlign: 'center',
          }}
        >
          Fondation Force, c'est aussi…
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 2 — Energetic word montage
          Each word pops in with spring bounce, fades out as next arrives.
      ══════════════════════════════════════════════════════════════════ */}
      {WORDS.map((w, i) => {
        const start   = WORD_BASE + i * WORD_STEP;
        const isLast  = i === WORDS.length - 1;
        const nextStart = start + WORD_STEP;

        // Spring-driven scale-in: slight overshoot gives the "pop" feel
        const wordScale = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: { stiffness: 280, damping: 15 },
        });

        const wordO = isLast
          ? interpolate(frame, [GRID_START - 15, GRID_START], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          : interpolate(frame, [nextStart - 8, nextStart + 10], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
              opacity: wordO,
              transform: `scale(${wordScale})`,
              transformOrigin: 'center center',
              pointerEvents: 'none',
            }}
          >
            {/* Prefix — small, muted */}
            <div
              style={{
                color: 'rgba(255,255,255,0.45)',
                fontSize: 22,
                fontFamily: 'sans-serif',
                fontWeight: 600,
                letterSpacing: 4,
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              {w.prefix}
            </div>

            {/* Main word — large, punchy */}
            <div
              style={{
                color: w.cyan ? '#4FC3F7' : '#FFFFFF',
                fontSize: 96,
                fontWeight: 800,
                fontFamily: 'sans-serif',
                textAlign: 'center',
                lineHeight: 1.0,
                letterSpacing: -1,
                ...(w.cyan ? { textShadow: '0 0 60px rgba(79,195,247,0.4)' } : {}),
              }}
            >
              {w.word}
            </div>
          </div>
        );
      })}

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 3 — CapCut image / video placeholders
          Layout: 4 cells in row 1, 3 cells in row 2.
          In CapCut: replace each dashed rectangle with your clip (1–2s each).
          All 7 clips span the same on-screen window — layer them individually.
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          padding: '42px 52px 52px',
          gap: 8,
          opacity: gridOpacity,
          pointerEvents: 'none',
        }}
      >
        {/* Grid label — hidden in final render; set SHOW_PLACEHOLDER_LABELS=true for CapCut alignment */}
        {SHOW_PLACEHOLDER_LABELS && (
          <div
            style={{
              color: 'rgba(255,255,255,0.38)',
              fontSize: 13,
              fontFamily: 'sans-serif',
              fontWeight: 600,
              letterSpacing: 5,
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: 10,
            }}
          >
            La communauté Force en images · ajouter vos clips CapCut ici
          </div>
        )}

        {/* Row 1: 4 equal cells */}
        <div style={{ display: 'flex', gap: 8, flex: 1 }}>
          {PLACEHOLDERS.slice(0, 4).map((label, i) => {
            const cellSpring = spring({
              frame: Math.max(0, frame - (GRID_START + i * CELL_DELAY)),
              fps,
              config: { stiffness: 260, damping: 22 },
            });
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(79, 195, 247, 0.05)',
                  border: '1.5px dashed rgba(79, 195, 247, 0.32)',
                  borderRadius: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transform: `scale(${cellSpring})`,
                  transformOrigin: 'center center',
                }}
              >
                {SHOW_PLACEHOLDER_LABELS && (
                  <div style={{ color: 'rgba(79, 195, 247, 0.55)', fontSize: 11, fontFamily: 'sans-serif', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase' }}>
                    CapCut
                  </div>
                )}
                {SHOW_PLACEHOLDER_LABELS && (
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, fontFamily: 'sans-serif', fontWeight: 500, textAlign: 'center', padding: '0 12px', lineHeight: 1.35 }}>
                    {label.replace('CAPCUT: ', '')}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Row 2: 3 wider cells */}
        <div style={{ display: 'flex', gap: 8, flex: 1 }}>
          {PLACEHOLDERS.slice(4).map((label, i) => {
            const idx = i + 4;
            const cellSpring = spring({
              frame: Math.max(0, frame - (GRID_START + idx * CELL_DELAY)),
              fps,
              config: { stiffness: 260, damping: 22 },
            });
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(79, 195, 247, 0.05)',
                  border: '1.5px dashed rgba(79, 195, 247, 0.32)',
                  borderRadius: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transform: `scale(${cellSpring})`,
                  transformOrigin: 'center center',
                }}
              >
                {SHOW_PLACEHOLDER_LABELS && (
                  <div style={{ color: 'rgba(79, 195, 247, 0.55)', fontSize: 11, fontFamily: 'sans-serif', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase' }}>
                    CapCut
                  </div>
                )}
                {SHOW_PLACEHOLDER_LABELS && (
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, fontFamily: 'sans-serif', fontWeight: 500, textAlign: 'center', padding: '0 16px', lineHeight: 1.35 }}>
                    {label.replace('CAPCUT: ', '')}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          PHASE 4 — Closing statement
      ══════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            opacity: cl1O,
            transform: `translateY(${cl1Y}px)`,
            color: 'rgba(255,255,255,0.85)',
            fontSize: 52,
            fontWeight: 400,
            fontFamily: 'sans-serif',
            textAlign: 'center',
          }}
        >
          pour améliorer
        </div>
        <div
          style={{
            opacity: cl2O,
            transform: `translateY(${cl2Y}px)`,
            color: '#4FC3F7',
            fontSize: 58,
            fontWeight: 700,
            fontFamily: 'sans-serif',
            textAlign: 'center',
          }}
        >
          la santé de demain.
        </div>
      </div>

    </AbsoluteFill>
  );
};
