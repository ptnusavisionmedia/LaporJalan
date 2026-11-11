import React from 'react';
import { Composition } from 'remotion';
import { LaporJalanAd } from './LaporJalanAd';
import { TIMING } from './constants';
import { LaporJalanTutorial } from './tutorial/Tutorial';
import { TOTAL_FRAMES } from './tutorial/data';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Primary Vertical 9:16 Video (1080x1920) */}
      <Composition
        id="LaporJalanVertical"
        component={() => <LaporJalanAd isVertical={true} />}
        durationInFrames={TIMING.totalFrames}
        fps={TIMING.fps}
        width={1080}
        height={1920}
      />

      {/* Secondary Horizontal 16:9 Video (1920x1080) */}
      <Composition
        id="LaporJalanHorizontal"
        component={() => <LaporJalanAd isVertical={false} />}
        durationInFrames={TIMING.totalFrames}
        fps={TIMING.fps}
        width={1920}
        height={1080}
      />
      <Composition id="TutorialVertical" component={() => <LaporJalanTutorial isVertical={true} />} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TutorialHorizontal" component={() => <LaporJalanTutorial isVertical={false} />} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
    </>
  );
};
