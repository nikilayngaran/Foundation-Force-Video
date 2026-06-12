import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

interface Props { sceneDuration: number }

function Pill({ children, delay }: { children: React.ReactNode; delay: number }) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(frame, [delay, delay + 20], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        color: 'rgba(255,255,255,0.75)',
        fontSize: 20,
        fontFamily: 'sans-serif',
        display: 'inline-block',
      }}
    >
      {children}
    </div>
  );
}

export const Scene5_Identity: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  const logoScale = spring({ frame: Math.max(0, frame - 20), fps, config: { stiffness: 120, damping: 8 } });

  const subtitleOpacity = interpolate(frame, [65, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
      }}
    >
      {/* Logo — displayed directly, no card */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 12px 60px rgba(0,0,0,0.6)',
        }}
      >
        <Img
          src={staticFile('logo/Foundation force logo.png')}
          style={{ width: 420, height: 420, objectFit: 'contain', display: 'block' }}
        />
      </div>

      {/* Subtitle */}
      <div style={{ opacity: subtitleOpacity, color: '#4FC3F7', fontSize: 26, fontFamily: 'sans-serif', textAlign: 'center' }}>
        Pour l'innovation et la recherche en santé
      </div>

      {/* Badges */}
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
        <Pill delay={80}>Reconnue d'utilité publique depuis 1991</Pill>
        <Pill delay={160}>🇫🇷 Alsace</Pill>
      </div>
    </AbsoluteFill>
  );
};
