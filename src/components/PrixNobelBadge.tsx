import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface Props {
  year: number;
  delay?: number;
}

export const PrixNobelBadge: React.FC<Props> = ({ year, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { stiffness: 200, damping: 10 },
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(245,200,66,0.15)',
        border: '1px solid #F5C842',
        borderRadius: 24,
        padding: '8px 20px',
        color: '#F5C842',
        fontSize: 20,
        fontFamily: 'sans-serif',
        fontWeight: 600,
        transform: `scale(${sc})`,
        transformOrigin: 'center center',
        marginTop: 20,
      }}
    >
      🏆 Prix Nobel {year}
    </div>
  );
};
