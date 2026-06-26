import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, spacing, shadows } from '../constants/theme';
import { user } from '../constants/data';

export default function VirtualCard({ showBalance = false }) {
  return (
    <View style={[styles.wrapper, shadows.card]}>
      <LinearGradient
        colors={colors.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.cardLabel}>Cartão Virtual</Text>
            <Text style={styles.cardType}>Crédito</Text>
          </View>
          <Ionicons name="wifi" size={24} color="rgba(255,255,255,0.7)" style={styles.contactless} />
        </View>

        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <View style={styles.chipInner} />
          </View>
        </View>

        <Text style={styles.cardNumber}>•••• •••• •••• 4829</Text>

        <View style={styles.footer}>
          <View>
            <Text style={styles.footerLabel}>Titular</Text>
            <Text style={styles.footerValue}>{user.name.toUpperCase()}</Text>
          </View>
          <View>
            <Text style={styles.footerLabel}>Validade</Text>
            <Text style={styles.footerValue}>12/28</Text>
          </View>
          {showBalance && (
            <View style={styles.limitContainer}>
              <Text style={styles.footerLabel}>Limite</Text>
              <Text style={styles.footerValue}>R$ 5.000</Text>
            </View>
          )}
        </View>

        <View style={styles.brandMark}>
          <Ionicons name="diamond" size={20} color="rgba(255,255,255,0.9)" />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  card: {
    padding: spacing.lg,
    minHeight: 200,
    borderRadius: borderRadius.lg,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '500',
  },
  cardType: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  contactless: {
    transform: [{ rotate: '90deg' }],
  },
  chipRow: {
    marginVertical: spacing.sm,
  },
  chip: {
    width: 40,
    height: 30,
    backgroundColor: 'rgba(255,215,0,0.8)',
    borderRadius: 6,
    padding: 4,
  },
  chipInner: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
    borderRadius: 3,
  },
  cardNumber: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 3,
    marginVertical: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  footerLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  footerValue: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  limitContainer: {
    alignItems: 'flex-end',
  },
  brandMark: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
  },
});
