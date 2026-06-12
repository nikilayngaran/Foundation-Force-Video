import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { LogoBadge } from './components/LogoBadge';
import { Scene1_Intro } from './scenes/Scene1_Intro';
import { Scene1b_Mission } from './scenes/Scene1b_Mission';
import { Scene2_Revolution } from './scenes/Scene2_Revolution';
import { Scene3_Timeline } from './scenes/Scene3_Timeline';
import { Scene4_Bridge } from './scenes/Scene4_Bridge';
import { Scene5_Identity } from './scenes/Scene5_Identity';
import { Scene6_Stats } from './scenes/Scene6_Stats';
import { Scene6b_Impact } from './scenes/Scene6b_Impact';
import { Scene6c_Community } from './scenes/Scene6c_Community';
import { Scene7_Outro } from './scenes/Scene7_Outro';

// Cross-fade overlap: each scene starts 15 frames before the previous ends.
//
//   Scene 1:    from=0,    dur=195   → ends  195   (6.5s)
//   Scene 1b:   from=180,  dur=285   → ends  465   (9.5s)  mission/vision
//   Scene 2:    from=450,  dur=225   → ends  675   (7.5s)
//   Scene 3:    from=660,  dur=885   → ends 1545   (29.5s) timeline
//   Scene 4:    from=1530, dur=285   → ends 1815   (9.5s)
//   Scene 5:    from=1800, dur=375   → ends 2175   (12.5s)
//   Scene 6:    from=2160, dur=555   → ends 2715   (18.5s)
//   Scene 6b:   from=2700, dur=660   → ends 3360   (22s)   Trophées Force
//   Scene 6c:   from=3345, dur=720   → ends 4065   (24s)   community montage
//   Scene 7:    from=4050, dur=570   → ends 4620   (19s)
//   Blank end:  4620–5220            (20s)

export const MyVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #0D1F35 0%, #1B3A5C 100%)',
      }}
    >
      <LogoBadge />

      <Sequence from={0} durationInFrames={195}>
        <Scene1_Intro sceneDuration={195} />
      </Sequence>

      <Sequence from={180} durationInFrames={285}>
        <Scene1b_Mission sceneDuration={285} />
      </Sequence>

      <Sequence from={450} durationInFrames={225}>
        <Scene2_Revolution sceneDuration={225} />
      </Sequence>

      <Sequence from={660} durationInFrames={885}>
        <Scene3_Timeline sceneDuration={885} />
      </Sequence>

      <Sequence from={1530} durationInFrames={285}>
        <Scene4_Bridge sceneDuration={285} />
      </Sequence>

      <Sequence from={1800} durationInFrames={375}>
        <Scene5_Identity sceneDuration={375} />
      </Sequence>

      <Sequence from={2160} durationInFrames={555}>
        <Scene6_Stats sceneDuration={555} />
      </Sequence>

      <Sequence from={2700} durationInFrames={660}>
        <Scene6b_Impact sceneDuration={660} />
      </Sequence>

      <Sequence from={3345} durationInFrames={720}>
        <Scene6c_Community sceneDuration={720} />
      </Sequence>

      <Sequence from={4050} durationInFrames={570}>
        <Scene7_Outro sceneDuration={570} />
      </Sequence>
    </AbsoluteFill>
  );
};
