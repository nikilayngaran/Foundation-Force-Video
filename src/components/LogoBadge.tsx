import React from 'react';
import { Img, staticFile } from 'remotion';

export const LogoBadge: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 32,
      left: 40,
      backgroundColor: '#FFFFFF',
      borderRadius: 14,
      width: 96,
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
      overflow: 'hidden',
      padding: 8,
    }}
  >
    <Img
      src={staticFile('logo/35 yrs logo.jpg')}
      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
    />
  </div>
);
