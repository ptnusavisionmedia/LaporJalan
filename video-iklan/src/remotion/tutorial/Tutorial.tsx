import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../constants';
import { FPS, sceneFrames, timing } from './data';
import { SCENES } from './scenes';
import { SceneFade } from './ui';
import { loadFont as loadBarlow } from '@remotion/google-fonts/BarlowSemiCondensed';
import { loadFont as loadPublic } from '@remotion/google-fonts/PublicSans';

loadBarlow('normal', { weights: ['500', '600', '700', '800'], subsets: ['latin'] });
loadPublic('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] });

const Subtitles: React.FC<{ isVertical: boolean }> = ({ isVertical }) => {
  const t = useCurrentFrame() / FPS;
  const s = timing.sentences.find((x) => t >= x.start - 0.05 && t < x.end + 0.2);
  if (!s) return null;
  const inn = interpolate(t, [s.start - 0.05, s.start + 0.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const out = interpolate(t, [s.end, s.end + 0.2], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', bottom: isVertical ? 120 : 52, left: 0, right: 0, display: 'flex', justifyContent: 'center', padding: isVertical ? '0 50px' : '0 120px', opacity: Math.min(inn, out), transform: `translateY(${(1 - inn) * 8}px)` }}>
      <div style={{ background: 'rgba(5,38,30,.94)', color: COLORS.cream, fontFamily: FONTS.title, fontWeight: 700, fontSize: isVertical ? 44 : 38, lineHeight: 1.22, textAlign: 'center', padding: isVertical ? '18px 38px' : '14px 32px', borderRadius: 22, border: '2px solid rgba(255,255,255,.94)', boxShadow: '0 14px 36px rgba(0,0,0,.55)', maxWidth: isVertical ? 960 : 1500 }}>
        {s.text}
      </div>
    </div>
  );
};

export const LaporJalanTutorial: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    <style>{`@import url('https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@500;600;700;800&family=Public+Sans:wght@400;500;600;700&display=swap');`}</style>
    <Audio src={staticFile('tutorial/master.mp3')} />
    {SCENES.map(({ id, C }) => {
      const { from, duration } = sceneFrames(id);
      return (
        <Sequence key={id} from={from} durationInFrames={duration + 6}>
          <SceneFade>
            <C isVertical={isVertical} />
          </SceneFade>
        </Sequence>
      );
    })}
    <Subtitles isVertical={isVertical} />
  </AbsoluteFill>
);
