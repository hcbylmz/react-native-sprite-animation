import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, PixelRatio, ImageSourcePropType, ViewStyle } from 'react-native';
import type { KnightAnimationKey } from '../types/knight';
import {
  KNIGHT_ANIMATIONS,
  KNIGHT_ANIMATION_KEYS,
  FRAME_PX,
  FRAME_DURATION_MS,
  KNIGHT_DISPLAY_SIZE,
} from '../constants/sprite';

export type { KnightAnimationKey };
export { KNIGHT_ANIMATION_KEYS };

export interface KnightSpriteViewerProps {
  animation?: KnightAnimationKey;
  style?: ViewStyle;
}

export default function KnightSpriteViewer({ animation = 'IDLE', style }: KnightSpriteViewerProps) {
  const source =
    ((animation && KNIGHT_ANIMATIONS[animation]) ?? KNIGHT_ANIMATIONS.IDLE) as ImageSourcePropType;

  const [frameIndex, setFrameIndex] = useState(0);
  const [sheetSize, setSheetSize] = useState({ width: 160, height: 32 });

  useEffect(() => {
    const resolved = Image.resolveAssetSource(source);
    if (resolved?.width && resolved?.height) {
      setSheetSize({ width: resolved.width, height: resolved.height });
    }
  }, [source]);

  const pixelRatio = PixelRatio.get();
  const logicalWidth = sheetSize.width / pixelRatio;
  const logicalHeight = sheetSize.height / pixelRatio;
  const cols = Math.max(1, Math.floor(logicalWidth / FRAME_PX));
  const rows = Math.max(1, Math.floor(logicalHeight / FRAME_PX));
  const frameCount = cols * rows;

  useEffect(() => {
    setFrameIndex(0);
  }, [animation]);

  useEffect(() => {
    const id = setInterval(() => {
      setFrameIndex((i) => (i + 1) % frameCount);
    }, FRAME_DURATION_MS);
    return () => clearInterval(id);
  }, [animation, frameCount]);

  const frameW = FRAME_PX;
  const frameH = FRAME_PX;
  const sheetW = FRAME_PX * cols;
  const sheetH = FRAME_PX * rows;

  const col = frameIndex % cols;
  const row = Math.floor(frameIndex / cols);
  const translateX = -col * FRAME_PX;
  const translateY = -row * FRAME_PX;

  const scale =
    frameW > 0 && frameH > 0
      ? Math.min(KNIGHT_DISPLAY_SIZE / frameW, KNIGHT_DISPLAY_SIZE / frameH, 10)
      : 1;

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.scaledFrame, { width: frameW, height: frameH, transform: [{ scale }] }]}>
        <View style={[styles.frameWindow, { width: frameW, height: frameH }]}>
          <View
            style={[
              styles.sheet,
              {
                width: sheetW,
                height: sheetH,
                transform: [{ translateX }, { translateY }],
              },
            ]}
          >
            <Image
              source={source}
              style={{ width: sheetW, height: sheetH }}
              resizeMode="stretch"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: KNIGHT_DISPLAY_SIZE,
  },
  scaledFrame: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameWindow: {
    overflow: 'hidden',
  },
  sheet: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
