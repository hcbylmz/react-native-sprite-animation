import type { ImageSourcePropType } from 'react-native';
import type { KnightAnimationKey } from '../types/knight';

export const FRAME_PX = 32;
export const FRAME_DURATION_MS = 120;
export const KNIGHT_DISPLAY_SIZE = 200;

export const WALK_DURATION_MS = 3000;
export const RUN_DURATION_MS = 1800;
export const MIN_SPEED = 0.25;
export const MAX_SPEED = 2;

export const MOVEMENT_ANIMATION_KEYS: readonly KnightAnimationKey[] = ['WALK', 'RUN'];

export const KNIGHT_ANIMATIONS: Record<KnightAnimationKey, ImageSourcePropType> = {
  IDLE: require('../assets/knight/IDLE.png'),
  WALK: require('../assets/knight/WALK.png'),
  RUN: require('../assets/knight/RUN.png'),
  'ATTACK 1': require('../assets/knight/ATTACK 1.png'),
  'ATTACK 2': require('../assets/knight/ATTACK 2.png'),
  'ATTACK 3': require('../assets/knight/ATTACK 3.png'),
  DEFEND: require('../assets/knight/DEFEND.png'),
  HURT: require('../assets/knight/HURT.png'),
  JUMP: require('../assets/knight/JUMP.png'),
  DEATH: require('../assets/knight/DEATH.png'),
};

export const KNIGHT_ANIMATION_KEYS: readonly KnightAnimationKey[] = Object.keys(
  KNIGHT_ANIMATIONS
) as KnightAnimationKey[];
