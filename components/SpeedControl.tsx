import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { theme } from '../constants/theme';

interface SpeedControlProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
}

export default function SpeedControl({ value, onChange, min, max }: SpeedControlProps) {
  return (
    <View style={styles.speedSection}>
      <Text style={styles.speedLabel}>Animation speed: {value.toFixed(2)}×</Text>
      <Slider
        style={styles.slider}
        minimumValue={min}
        maximumValue={max}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={theme.colors.accent}
        maximumTrackTintColor={theme.colors.sliderTrack}
        thumbTintColor={theme.colors.accent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  speedSection: {
    width: '100%',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  speedLabel: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  slider: {
    width: '100%',
    height: 32,
  },
});
