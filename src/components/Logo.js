import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius } from '../constants/theme';

export default function Logo({ size = 'large', showText = true, light = false }) {
  const iconSize = size === 'large' ? 48 : size === 'medium' ? 36 : 28;
  const containerSize = size === 'large' ? 80 : size === 'medium' ? 60 : 44;

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.iconContainer,
          {
            width: containerSize,
            height: containerSize,
            borderRadius: containerSize / 2,
          },
        ]}
      >
        <Ionicons name="diamond" size={iconSize} color={colors.white} />
      </View>
      {showText && (
        <Text style={[styles.brandName, light && styles.brandNameLight, size === 'small' && styles.brandNameSmall]}>
          KetyBanck
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.full,
  },
  brandName: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: -0.5,
  },
  brandNameLight: {
    color: colors.white,
  },
  brandNameSmall: {
    fontSize: 20,
  },
});
