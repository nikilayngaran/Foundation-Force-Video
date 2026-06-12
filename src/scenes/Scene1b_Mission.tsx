import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { AnimatedLine, CinematicTextScene, HighlightText, SectionLabel } from '../components/CinematicText';

// ── Timing map (scene-relative frames) ───────────────────────────────────────
//   fr  15  SectionLabel        "LA MISSION DE FORCE"
//   fr  38  Intro line          "Depuis 35 ans…"
//   fr  63  HighlightText       "Fondation Force" brightens
//   fr  80  Main line 1         "une découverte ne change la vie des patients"
//   fr 105  HighlightText       "patients" brightens
//   fr 114  Main line 2         "que si elle franchit le dernier kilomètre —"
//   fr 139  HighlightText       "le dernier kilomètre" brightens
//   fr 152  Italic close        "celui de la preuve…"
// ─────────────────────────────────────────────────────────────────────────────

interface Props { sceneDuration: number }

export const Scene1b_Mission: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();

  const fadeIn  = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <CinematicTextScene opacity={Math.min(fadeIn, fadeOut)} paddingX={200}>

      <SectionLabel delay={15}>La Mission de Force</SectionLabel>

      {/* Breathing room under label */}
      <div style={{ height: 48 }} />

      {/* Intro — italic conviction setup */}
      <AnimatedLine
        delay={38}
        duration={26}
        style={{
          color: 'rgba(255,255,255,0.58)',
          fontSize: 26,
          fontWeight: 400,
          fontStyle: 'italic',
        }}
      >
        Depuis 35 ans, la{' '}
        <HighlightText delay={63}>Fondation Force</HighlightText>
        {' '}soutient une conviction simple :
      </AnimatedLine>

      {/* Generous gap before the main conviction */}
      <div style={{ height: 52 }} />

      {/* Main line 1 — the condition */}
      <AnimatedLine
        delay={80}
        duration={30}
        style={{
          color: '#FFFFFF',
          fontSize: 50,
          fontWeight: 700,
        }}
      >
        une découverte ne change la vie des{' '}
        <HighlightText delay={105}>patients</HighlightText>
      </AnimatedLine>

      {/* Tight gap — these two lines are one thought */}
      <div style={{ height: 14 }} />

      {/* Main line 2 — the last kilometre */}
      <AnimatedLine
        delay={114}
        duration={30}
        style={{
          color: '#FFFFFF',
          fontSize: 50,
          fontWeight: 700,
        }}
      >
        que si elle franchit{' '}
        <HighlightText delay={139}>le dernier kilomètre</HighlightText>
        {' '}:
      </AnimatedLine>

      {/* Generous gap before the closing note */}
      <div style={{ height: 52 }} />

      {/* Quiet italic conclusion */}
      <AnimatedLine
        delay={152}
        duration={26}
        yStart={16}
        style={{
          color: 'rgba(255,255,255,0.52)',
          fontSize: 28,
          fontWeight: 300,
          fontStyle: 'italic',
        }}
      >
        la preuve, le soin, l'usage réel.
      </AnimatedLine>

    </CinematicTextScene>
  );
};
