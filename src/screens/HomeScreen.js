import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  ScreenContainer,
  VirtualCard,
  QuickAction,
  SectionTitle,
} from '../components';
import { user, quickActions, recentTransactions } from '../constants/data';
import { colors, spacing, borderRadius } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function HomeScreen() {
  const { colors: themeColors } = useTheme();
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: themeColors.textSecondary }]}>Olá,</Text>
          <Text style={[styles.userName, { color: themeColors.text }]}>{user.firstName} 👋</Text>
        </View>
        <TouchableOpacity style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={styles.avatarText}>{user.firstName[0]}</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.balanceCard, { backgroundColor: themeColors.surface }]}>
        <View style={styles.balanceHeader}>
          <Text style={[styles.balanceLabel, { color: themeColors.textSecondary }]}>Saldo disponível</Text>
          <TouchableOpacity onPress={() => setBalanceVisible(!balanceVisible)}>
            <Ionicons
              name={balanceVisible ? 'eye-outline' : 'eye-off-outline'}
              size={22}
              color={themeColors.textSecondary}
            />
          </TouchableOpacity>
        </View>
        <Text style={[styles.balanceValue, { color: themeColors.text }]}>
          {balanceVisible ? formatCurrency(user.balance) : 'R$ ••••••'}
        </Text>
        <Text style={[styles.accountInfo, { color: themeColors.textMuted }]}>
          Ag {user.agency} · Cc {user.accountNumber}
        </Text>
      </View>

      <View style={styles.cardSection}>
        <VirtualCard showBalance />
      </View>

      <SectionTitle title="Ações rápidas" />
      <View style={styles.quickActions}>
        {quickActions.map((action) => (
          <QuickAction key={action.id} icon={action.icon} label={action.label} onPress={() => {}} />
        ))}
      </View>

      <SectionTitle title="Últimas movimentações" />
      <View style={[styles.transactionsList, { backgroundColor: themeColors.surface }]}>
        {recentTransactions.map((tx, index) => (
          <View
            key={tx.id}
            style={[
              styles.transactionItem,
              index < recentTransactions.length - 1 && {
                borderBottomColor: themeColors.border,
                borderBottomWidth: StyleSheet.hairlineWidth,
              },
            ]}
          >
            <View
              style={[
                styles.txIcon,
                { backgroundColor: tx.type === 'credit' ? 'rgba(0,200,83,0.15)' : 'rgba(130,10,209,0.1)' },
              ]}
            >
              <Ionicons
                name={tx.type === 'credit' ? 'arrow-down' : 'arrow-up'}
                size={18}
                color={tx.type === 'credit' ? colors.success : colors.primary}
              />
            </View>
            <View style={styles.txInfo}>
              <Text style={[styles.txTitle, { color: themeColors.text }]}>{tx.title}</Text>
              <Text style={[styles.txSubtitle, { color: themeColors.textSecondary }]}>{tx.subtitle}</Text>
            </View>
            <Text
              style={[
                styles.txAmount,
                { color: tx.type === 'credit' ? colors.success : themeColors.text },
              ]}
            >
              {tx.type === 'credit' ? '+' : ''}
              {formatCurrency(Math.abs(tx.amount))}
            </Text>
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '400',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  balanceCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  balanceValue: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: spacing.xs,
  },
  accountInfo: {
    fontSize: 13,
  },
  cardSection: {
    marginBottom: spacing.sm,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  transactionsList: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txInfo: {
    flex: 1,
  },
  txTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  txSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  txAmount: {
    fontSize: 15,
    fontWeight: '600',
  },
});
