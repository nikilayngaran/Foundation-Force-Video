import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ECGLine } from '../components/ECGLine';

interface Props { sceneDuration: number }

export const Scene7_Outro: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = fadeIn;

  const ecgProgress = interpolate(frame, [0, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const line1Opacity = interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line1Y = interpolate(frame, [40, 70], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const line2Opacity = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line2Y = interpolate(frame, [100, 130], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const logoScale = spring({ frame: Math.max(0, frame - 150), fps, config: { stiffness: 100, damping: 10 } });

  const urlOpacity = interpolate(frame, [220, 250], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [280, 310], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
      }}
    >
      {/* Text block */}
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
            fontSize: 52,
            fontWeight: 700,
            fontFamily: 'sans-serif',
            marginBottom: 12,
          }}
        >
          <span style={{ color: '#FFFFFF' }}>Les découvertes de demain s'écrivent </span>
          <span style={{ color: '#4FC3F7' }}>aujourd'hui.</span>
        </div>
        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
            color: '#4FC3F7',
            fontSize: 38,
            fontFamily: 'sans-serif',
            fontWeight: 500,
          }}
        >
          Et elles ont besoin de vous.
        </div>
      </div>

      {/* Logo card */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          width: 160,
          height: 160,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${logoScale})`,
          boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
          overflow: 'hidden',
          padding: 14,
        }}
      >
        <Img src={staticFile('logo/Foundation force logo.png')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </div>

      {/* URL */}
      <div style={{ opacity: urlOpacity, color: '#FFFFFF', fontSize: 36, fontWeight: 700, fontFamily: 'sans-serif', letterSpacing: 1 }}>
        fondation-force.fr
      </div>

      {/* Subtitle */}
      <div style={{ opacity: subtitleOpacity, color: 'rgba(255,255,255,0.5)', fontSize: 22, fontFamily: 'sans-serif', letterSpacing: 2 }}>
        Pour l'innovation et la recherche en santé
      </div>

      <ECGLine progress={ecgProgress} opacity={0.2} />
    </AbsoluteFill>
  );
};
