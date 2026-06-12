/**
 * CinematicText — reusable building blocks for premium text-only scenes.
 *
 * Exports:
 *   CinematicTextScene  — wrapper: safe margins, centered column, subtle radial glow
 *   SectionLabel        — small uppercase section identifier
 *   AnimatedLine        — single line that fades up from below at a given frame
 *   HighlightText       — inline span that brightens to cyan at a given frame
 */

import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

// ── CinematicTextScene ────────────────────────────────────────────────────────

interface CinematicTextSceneProps {
  opacity: number;
  children: React.ReactNode;
  paddingX?: number;     // horizontal safe margin, default 180
  justify?: 'center' | 'flex-start';
}

export const CinematicTextScene: React.FC<CinematicTextSceneProps> = ({
  opacity,
  children,
  paddingX = 180,
  justify = 'center',
}) => {
  const frame = useCurrentFrame();

  // Very subtle radial glow that breathes slowly — adds depth without distraction.
  // Max effective opacity ≈ 0.09 (glow factor × gradient alpha).
  const glowO = interpolate(
    frame,
    [0, 45, 100, 160, 220, 280],
    [0, 0.55, 1.0, 0.60, 1.0, 0.70],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        opacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: justify,
        padding: `80px ${paddingX}px`,
      }}
    >
      {/* Radial breathing glow at centre — very faint, just adds warmth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 68% 55% at 50% 50%, rgba(79,195,247,0.09) 0%, transparent 70%)',
          opacity: glowO,
          pointerEvents: 'none',
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

// ── SectionLabel ──────────────────────────────────────────────────────────────

interface SectionLabelProps {
  delay: number;
  children: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ delay, children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [delay, delay + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [delay, delay + 22], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        opacity: o,
        transform: `translateY(${y}px)`,
        color: 'rgba(255,255,255,0.38)',
        fontSize: 13,
        fontFamily: 'sans-serif',
        fontWeight: 700,
        letterSpacing: 6,
        textTransform: 'uppercase',
        textAlign: 'center',
      }}
    >
      {children}
    </div>
  );
};

// ── AnimatedLine ──────────────────────────────────────────────────────────────

interface AnimatedLineProps {
  delay: number;
  duration?: number;     // animation length in frames, default 28
  yStart?: number;       // starting Y offset in px, default 22
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const AnimatedLine: React.FC<AnimatedLineProps> = ({
  delay,
  duration = 28,
  yStart = 22,
  children,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [delay, delay + duration], [yStart, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        opacity: o,
        transform: `translateY(${y}px)`,
        textAlign: 'center',
        lineHeight: 1.38,
        fontFamily: 'sans-serif',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ── HighlightText ─────────────────────────────────────────────────────────────
// Inline element. Starts slightly dimmed, brightens to full at `delay`.
// Works inside AnimatedLine — the parent controls overall visibility,
// HighlightText adds the secondary "keyword lights up" reveal on top.

interface HighlightTextProps {
  delay: number;          // scene frame when brightness peaks
  children: React.ReactNode;
  color?: string;
}

export const HighlightText: React.FC<HighlightTextProps> = ({
  delay,
  children,
  color = '#4FC3F7',
}) => {
  const frame = useCurrentFrame();
  // Start transitioning 10f before delay so the reveal feels natural,
  // not like a sudden switch.
  const o = interpolate(frame, [delay - 10, delay + 18], [0.30, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <span style={{ color, opacity: o }}>
      {children}
    </span>
  );
};
