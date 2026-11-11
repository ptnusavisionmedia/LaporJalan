import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile } from 'remotion';
import { TIMING } from './constants';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Brand } from './scenes/Scene2Brand';
import { Scene3Report } from './scenes/Scene3Report';
import { Scene4MapStatus } from './scenes/Scene4MapStatus';
import { Scene5Warning } from './scenes/Scene5Warning';
import { Scene6Outro } from './scenes/Scene6Outro';
import { SubtitleOverlay } from './components/SubtitleOverlay';

export const LaporJalanAd: React.FC<{ isVertical?: boolean }> = ({ isVertical = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {/* Google Fonts Preload link */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@500;600;700;800&family=Public+Sans:wght@400;500;600;700&display=swap');
      `}</style>

      {/* Master Audio Track (Voiceover + Ducked Music + SFX) */}
      <Audio src={staticFile('assets/audio/master_audio.mp3')} volume={1} />

      {/* Scene 1: Hook Masalah (0.0s - 4.0s) */}
      <Sequence from={TIMING.scene1.start} durationInFrames={TIMING.scene1.duration}>
        <Scene1Hook isVertical={isVertical} />
      </Sequence>

      {/* Scene 2: Brand Reveal (4.0s - 7.0s) */}
      <Sequence from={TIMING.scene2.start} durationInFrames={TIMING.scene2.duration}>
        <Scene2Brand isVertical={isVertical} />
      </Sequence>

      {/* Scene 3: Buat Laporan (7.0s - 13.0s) */}
      <Sequence from={TIMING.scene3.start} durationInFrames={TIMING.scene3.duration}>
        <Scene3Report isVertical={isVertical} />
      </Sequence>

      {/* Scene 4: Peta & Detail Status (13.0s - 19.0s) */}
      <Sequence from={TIMING.scene4.start} durationInFrames={TIMING.scene4.duration}>
        <Scene4MapStatus isVertical={isVertical} />
      </Sequence>

      {/* Scene 5: Peringatan Area Berbahaya (19.0s - 25.0s) */}
      <Sequence from={TIMING.scene5.start} durationInFrames={TIMING.scene5.duration}>
        <Scene5Warning isVertical={isVertical} />
      </Sequence>

      {/* Scene 6: Before/After Slider & Outro (25.0s - 30.0s) */}
      <Sequence from={TIMING.scene6.start} durationInFrames={TIMING.scene6.duration}>
        <Scene6Outro isVertical={isVertical} />
      </Sequence>

      {/* Synchronized Subtitles Overlay (active during voiceover) */}
      <SubtitleOverlay isVertical={isVertical} />
    </AbsoluteFill>
  );
};
