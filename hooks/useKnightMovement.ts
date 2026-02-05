import { useRef, useEffect } from 'react';
import { Animated, Dimensions } from 'react-native';
import type { KnightAnimationKey } from '../types/knight';
import {
  MOVEMENT_ANIMATION_KEYS,
  KNIGHT_DISPLAY_SIZE,
  WALK_DURATION_MS,
  RUN_DURATION_MS,
} from '../constants/sprite';

const FALLBACK_SECTION_WIDTH = Dimensions.get('window').width - 32;

export function useKnightMovement(
  currentAnimation: KnightAnimationKey,
  spriteAreaWidth: number,
  speed: number
) {
  const moveX = useRef(new Animated.Value(0)).current;
  const isMovementAnimation = MOVEMENT_ANIMATION_KEYS.includes(currentAnimation);
  const sectionWidth = spriteAreaWidth > 0 ? spriteAreaWidth : FALLBACK_SECTION_WIDTH;
  const travelDistance = Math.max(0, sectionWidth - KNIGHT_DISPLAY_SIZE);

  useEffect(() => {
    if (!isMovementAnimation) return;
    if (travelDistance <= 0) return;

    moveX.setValue(0);
    const baseDuration = currentAnimation === 'RUN' ? RUN_DURATION_MS : WALK_DURATION_MS;
    const duration = Math.max(100, Math.round(baseDuration / speed));

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(moveX, {
          toValue: travelDistance,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(moveX, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isMovementAnimation, travelDistance, currentAnimation, moveX, speed]);

  useEffect(() => {
    if (!isMovementAnimation) moveX.setValue(0);
  }, [isMovementAnimation, moveX]);

  return { moveX, isMovementAnimation };
}
