import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, borderRadius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function Button({ title, onPress, variant = 'primary', disabled = false, loading = false, style }) {
  const { colors: themeColors } = useTheme();

  const variantStyles = {
    primary: {
      backgroundColor: colors.primary,
      textColor: colors.white,
      borderColor: colors.primary,
    },
    outline: {
      backgroundColor: 'transparent',
      textColor: colors.primary,
      borderColor: colors.primary,
    },
    ghost: {
      backgroundColor: themeColors.surface,
      textColor: themeColors.text,
      borderColor: themeColors.border,
    },
    inverted: {
      backgroundColor: colors.white,
      textColor: colors.primary,
      borderColor: colors.white,
    },
  };

  const current = variantStyles[variant];

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: current.backgroundColor,
          borderColor: current.borderColor,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={current.textColor} />
      ) : (
        <Text style={[styles.text, { color: current.textColor }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    minHeight: 52,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
