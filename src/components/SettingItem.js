import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function SettingItem({ icon, label, type = 'navigate', value, onToggle, onPress, danger = false }) {
  const { colors: themeColors } = useTheme();

  const textColor = danger ? colors.error : themeColors.text;
  const iconColor = danger ? colors.error : colors.primary;

  return (
    <TouchableOpacity
      style={[styles.row, { borderBottomColor: themeColors.border }]}
      onPress={type === 'toggle' ? onToggle : onPress}
      activeOpacity={type === 'toggle' ? 1 : 0.6}
      disabled={type === 'toggle' && !onToggle}
    >
      <View style={[styles.iconBox, { backgroundColor: danger ? 'rgba(255,82,82,0.1)' : 'rgba(130,10,209,0.1)' }]}>
        <Ionicons name={icon} size={22} color={iconColor} />
      </View>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      {type === 'toggle' ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: themeColors.border, true: colors.primaryLight }}
          thumbColor={value ? colors.primary : themeColors.textMuted}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color={themeColors.textMuted} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
});
