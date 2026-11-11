import timing from '../../../public/tutorial/timing.json';
import rects from '../../../public/tutorial/rects.json';
import cues from '../../../public/tutorial/cues.json';

export const FPS = 30;
export { timing, rects, cues };

export type Rect = { x: number; y: number; w: number; h: number };

export const scene = (id: string) => timing.scenes.find((s) => s.id === id)!;
export const sentences = (id: string) => timing.sentences.filter((s) => s.scene === id);

/** Waktu cue dalam detik, relatif terhadap awal adegan. */
export const cueT = (sceneId: string, name: string): number => {
  const [idx, off] = (cues as Record<string, Record<string, [number, number]>>)[sceneId][name];
  return sentences(sceneId)[idx].start - scene(sceneId).start + off;
};

export const sceneFrames = (id: string) => {
  const s = scene(id);
  return { from: Math.round(s.start * FPS), duration: Math.round((s.end - s.start) * FPS) };
};

export const TOTAL_FRAMES = Math.ceil(timing.total * FPS);
