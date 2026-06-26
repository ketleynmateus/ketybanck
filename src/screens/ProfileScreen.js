import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { ScreenContainer, SettingItem, SectionTitle } from '../components';
import { user, settings as settingsData } from '../constants/data';
import { colors, spacing, borderRadius } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function ProfileScreen() {
  const { colors: themeColors, isDark, toggleTheme } = useTheme();
  const [settings, setSettings] = useState(settingsData);

  const handleToggle = (id) => {
    if (id === 'darkmode') {
      toggleTheme();
      setSettings((prev) =>
        prev.map((s) => (s.id === id ? { ...s, value: !isDark } : s))
      );
      return;
    }

    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, value: !s.value } : s))
    );
  };

  const handlePress = (item) => {
    if (item.id === 'logout') {
      Alert.alert('Sair', 'Deseja realmente sair da sua conta?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Sair', style: 'destructive' },
      ]);
      return;
    }
    Alert.alert(item.label, 'Funcionalidade simulada para demonstração.');
  };

  const syncedSettings = settings.map((s) =>
    s.id === 'darkmode' ? { ...s, value: isDark } : s
  );

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: themeColors.text }]}>Perfil</Text>
      </View>

      <View style={[styles.profileCard, { backgroundColor: themeColors.surface }]}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarLargeText}>{user.name.split(' ').map((n) => n[0]).join('')}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={[styles.profileName, { color: themeColors.text }]}>{user.name}</Text>
          <Text style={[styles.profileEmail, { color: themeColors.textSecondary }]}>{user.email}</Text>
          <Text style={[styles.profilePhone, { color: themeColors.textMuted }]}>{user.phone}</Text>
        </View>
      </View>

      <View style={[styles.accountDetails, { backgroundColor: themeColors.surface }]}>
        <View style={styles.detailRow}>
          <Text style={[styles.detailLabel, { color: themeColors.textSecondary }]}>CPF</Text>
          <Text style={[styles.detailValue, { color: themeColors.text }]}>{user.cpf}</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
        <View style={styles.detailRow}>
          <Text style={[styles.detailLabel, { color: themeColors.textSecondary }]}>Agência</Text>
          <Text style={[styles.detailValue, { color: themeColors.text }]}>{user.agency}</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
        <View style={styles.detailRow}>
          <Text style={[styles.detailLabel, { color: themeColors.textSecondary }]}>Conta</Text>
          <Text style={[styles.detailValue, { color: themeColors.text }]}>{user.accountNumber}</Text>
        </View>
      </View>

      <SectionTitle title="Configurações" />
      <View style={[styles.settingsList, { backgroundColor: themeColors.surface }]}>
        {syncedSettings.map((item) => (
          <SettingItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            type={item.type}
            value={item.value}
            danger={item.danger}
            onToggle={() => handleToggle(item.id)}
            onPress={() => handlePress(item)}
          />
        ))}
      </View>

      <Text style={[styles.version, { color: themeColors.textMuted }]}>KetyBanck v1.0.0</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing.md,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  avatarLarge: {
    width: 72,
    height: 72,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLargeText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '700',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
  },
  profileEmail: {
    fontSize: 14,
    marginTop: 4,
  },
  profilePhone: {
    fontSize: 13,
    marginTop: 2,
  },
  accountDetails: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  settingsList: {
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: spacing.lg,
  },
});
