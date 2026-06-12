import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { AnimatedLine, CinematicTextScene, HighlightText, SectionLabel } from '../components/CinematicText';

// ── Timing map (scene-relative frames) ───────────────────────────────────────
//   fr  15  Faint lead-in       "Mais aucune découverte ne tombe du ciel."
//   fr  55  "Derrière chacune,"
//   fr  76  "il y a des chercheurs,"   HighlightText "chercheurs" fr 96
//   fr  96  "des moyens,"              HighlightText "des moyens" fr 116
//   fr 114  "et une volonté."
//   fr 150  Finale              "faire avancer la santé."  (full cyan, larger)
// ─────────────────────────────────────────────────────────────────────────────

interface Props { sceneDuration: number }

export const Scene4_Bridge: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();

  const fadeIn  = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <CinematicTextScene opacity={Math.min(fadeIn, fadeOut)} paddingX={240}>

      {/* Faint philosophical opener — sets the thought, doesn't crowd */}
      <AnimatedLine
        delay={15}
        duration={32}
        yStart={14}
        style={{
          color: 'rgba(255,255,255,0.38)',
          fontSize: 32,
          fontWeight: 300,
          fontStyle: 'italic',
        }}
      >
        Mais aucune découverte ne tombe du ciel.
      </AnimatedLine>

      {/* Generous pause before the build-up */}
      <div style={{ height: 56 }} />

      {/* Build-up — each phrase arrives on its own beat */}
      <AnimatedLine
        delay={55}
        duration={26}
        style={{ color: '#FFFFFF', fontSize: 44, fontWeight: 600 }}
      >
        Derrière chacune,
      </AnimatedLine>

      <div style={{ height: 12 }} />

      <AnimatedLine
        delay={76}
        duration={26}
        style={{ color: '#FFFFFF', fontSize: 44, fontWeight: 600 }}
      >
        il y a des{' '}
        <HighlightText delay={96}>chercheurs,</HighlightText>
      </AnimatedLine>

      <div style={{ height: 12 }} />

      <AnimatedLine
        delay={96}
        duration={26}
        style={{ color: '#FFFFFF', fontSize: 44, fontWeight: 600 }}
      >
        <HighlightText delay={116}>des moyens,</HighlightText>
      </AnimatedLine>

      <div style={{ height: 12 }} />

      <AnimatedLine
        delay={114}
        duration={26}
        style={{ color: 'rgba(255,255,255,0.78)', fontSize: 44, fontWeight: 500 }}
      >
        et une volonté.
      </AnimatedLine>

      {/* Wide gap — the finale lands as a separate emotional beat */}
      <div style={{ height: 56 }} />

      {/* Finale — slightly larger, full cyan: the destination of all the above */}
      <AnimatedLine
        delay={150}
        duration={32}
        yStart={18}
        style={{
          color: '#4FC3F7',
          fontSize: 56,
          fontWeight: 700,
        }}
      >
        faire avancer la santé.
      </AnimatedLine>

    </CinematicTextScene>
  );
};
