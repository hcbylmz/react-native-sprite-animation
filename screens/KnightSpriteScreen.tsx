import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  LayoutChangeEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import KnightSpriteViewer, { KNIGHT_ANIMATION_KEYS } from '../components/KnightSpriteViewer';
import Header from '../components/Header';
import SpeedControl from '../components/SpeedControl';
import type { KnightAnimationKey } from '../types/knight';
import { theme } from '../constants/theme';
import {
  KNIGHT_DISPLAY_SIZE,
  MIN_SPEED,
  MAX_SPEED,
  MOVEMENT_ANIMATION_KEYS,
} from '../constants/sprite';
import { useKnightMovement } from '../hooks/useKnightMovement';

export default function KnightSpriteScreen() {
  const [currentAnimation, setCurrentAnimation] = useState<KnightAnimationKey>('IDLE');
  const [spriteAreaWidth, setSpriteAreaWidth] = useState(0);
  const [speed, setSpeed] = useState(1);
  const { moveX, isMovementAnimation } = useKnightMovement(
    currentAnimation,
    spriteAreaWidth,
    speed
  );

  const handleLayout = (e: LayoutChangeEvent) => {
    setSpriteAreaWidth(e.nativeEvent.layout.width);
  };

  return (
    <LinearGradient
      colors={[...theme.colors.backgroundGradient]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.headerWrapper}>
          <Header />
        </View>
        <View style={styles.centeredContent}>
          <View style={styles.spriteArea} onLayout={handleLayout}>
            <View
              style={[
                styles.spriteWrap,
                isMovementAnimation ? styles.spriteWrapLeft : styles.spriteWrapCenter,
              ]}
            >
              <Animated.View
                style={[
                  styles.knightMovement,
                  isMovementAnimation && styles.knightMovementLeft,
                  { width: KNIGHT_DISPLAY_SIZE, transform: [{ translateX: moveX }] },
                ]}
              >
                <KnightSpriteViewer animation={currentAnimation} />
              </Animated.View>
            </View>
          </View>

          <ScrollView
            style={styles.buttonsScroll}
            contentContainerStyle={styles.buttonsContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.buttonGrid}>
              {KNIGHT_ANIMATION_KEYS.map((key) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.button,
                    currentAnimation === key && styles.buttonActive,
                  ]}
                  onPress={() => setCurrentAnimation(key)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      currentAnimation === key && styles.buttonTextActive,
                    ]}
                  >
                    {key}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.sliderSlot}>
              {MOVEMENT_ANIMATION_KEYS.includes(currentAnimation) && (
                <SpeedControl
                  value={speed}
                  onChange={setSpeed}
                  min={MIN_SPEED}
                  max={MAX_SPEED}
                />
              )}
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  headerWrapper: {
    flexShrink: 0,
    minHeight: 48,
  },
  centeredContent: {
    flex: 1,
    justifyContent: 'center',
  },
  spriteArea: {
    alignItems: 'flex-start',
    paddingVertical: 24,
    paddingHorizontal: 0,
    backgroundColor: theme.colors.spriteAreaBg,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  spriteWrap: {
    width: '100%',
  },
  spriteWrapLeft: {
    alignItems: 'flex-start',
  },
  spriteWrapCenter: {
    alignItems: 'center',
  },
  knightMovement: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  knightMovementLeft: {
    alignSelf: 'flex-start',
  },
  buttonsScroll: {
    flexGrow: 0,
  },
  buttonsContent: {
    padding: 16,
    paddingBottom: 32,
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  sliderSlot: {
    minHeight: 78,
    width: '100%',
    justifyContent: 'center',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    backgroundColor: theme.colors.buttonBg,
    borderRadius: 10,
    minWidth: 100,
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: theme.colors.buttonActive,
  },
  buttonText: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  buttonTextActive: {
    color: theme.colors.text,
  },
});
