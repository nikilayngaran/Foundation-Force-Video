import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface Props {
  finalValue: number;
  label: string;
  color: string;
  delay: number;
  suffix?: string;
  prefix?: string;     // prepended before the animated number
  isDecimal?: boolean;
  subLabel?: string;
  compact?: boolean;   // smaller card for denser layouts (4-up rows)
}

export const StatCard: React.FC<Props> = ({
  finalValue,
  label,
  color,
  delay,
  suffix = '',
  prefix = '',
  isDecimal = false,
  subLabel,
  compact = false,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [delay, delay + 25], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const counted = interpolate(frame, [delay, delay + 60], [0, finalValue], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const numStr = isDecimal
    ? counted.toFixed(1).replace('.', ',')
    : Math.round(counted).toString();

  const display = `${prefix}${numStr}${suffix}`;

  const numSize  = compact ? 68  : 88;
  const labelSz  = compact ? 18  : 24;
  const subSz    = compact ? 15  : 19;
  const minW     = compact ? 220 : 320;
  const padStyle = compact ? '28px 36px' : '44px 52px';

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        backgroundColor: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 20,
        padding: padStyle,
        minWidth: minW,
        textAlign: 'center',
      }}
    >
      <div style={{ color, fontSize: numSize, fontWeight: 900, fontFamily: 'sans-serif', lineHeight: 1 }}>
        {display}
      </div>
      <div style={{ color: '#FFFFFF', fontSize: labelSz, fontFamily: 'sans-serif', marginTop: 14, opacity: 0.85 }}>
        {label}
      </div>
      {subLabel && (
        <div style={{ color, fontSize: subSz, fontFamily: 'sans-serif', marginTop: 8, fontStyle: 'italic' }}>
          {subLabel}
        </div>
      )}
    </div>
  );
};
