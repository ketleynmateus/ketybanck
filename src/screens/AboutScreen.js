import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, SectionTitle, Logo } from '../components';
import { company, brand } from '../constants/data';
import { colors, spacing, borderRadius } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

function InfoBlock({ icon, title, content, children }) {
  const { colors: themeColors } = useTheme();

  return (
    <View style={[styles.infoBlock, { backgroundColor: themeColors.surface }]}>
      <View style={styles.infoHeader}>
        <View style={styles.infoIconBox}>
          <Ionicons name={icon} size={20} color={colors.primary} />
        </View>
        <Text style={[styles.infoTitle, { color: themeColors.text }]}>{title}</Text>
      </View>
      {content ? (
        <Text style={[styles.infoContent, { color: themeColors.textSecondary }]}>{content}</Text>
      ) : (
        children
      )}
    </View>
  );
}

export default function AboutScreen() {
  const { colors: themeColors } = useTheme();

  return (
    <ScreenContainer>
      <View style={styles.hero}>
        <Logo size="medium" />
        <Text style={[styles.heroSubtitle, { color: themeColors.textSecondary }]}>
          Conheça a história por trás da {brand.name}
        </Text>
      </View>

      <InfoBlock icon="time-outline" title="Nossa História" content={company.history} />

      <InfoBlock icon="rocket-outline" title="Missão" content={company.mission} />

      <InfoBlock icon="eye-outline" title="Visão" content={company.vision} />

      <InfoBlock icon="heart-outline" title="Valores">
        <View style={styles.valuesGrid}>
          {company.values.map((value) => (
            <View key={value} style={[styles.valueChip, { backgroundColor: 'rgba(130,10,209,0.12)' }]}>
              <Text style={[styles.valueText, { color: colors.primary }]}>{value}</Text>
            </View>
          ))}
        </View>
      </InfoBlock>

      <SectionTitle title="Nossos diferenciais" />
      {company.differentials.map((item) => (
        <View
          key={item.title}
          style={[styles.differential, { backgroundColor: themeColors.surface, borderColor: themeColors.border }]}
        >
          <View style={styles.differentialDot} />
          <View style={styles.differentialContent}>
            <Text style={[styles.differentialTitle, { color: themeColors.text }]}>{item.title}</Text>
            <Text style={[styles.differentialDesc, { color: themeColors.textSecondary }]}>
              {item.description}
            </Text>
          </View>
        </View>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.sm,
  },
  heroSubtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: spacing.md,
  },
  infoBlock: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  infoIconBox: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.sm,
    backgroundColor: 'rgba(130,10,209,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  infoContent: {
    fontSize: 14,
    lineHeight: 22,
  },
  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  valueChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  valueText: {
    fontSize: 13,
    fontWeight: '600',
  },
  differential: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    marginBottom: spacing.sm,
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  differentialDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: 6,
  },
  differentialContent: {
    flex: 1,
  },
  differentialTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  differentialDesc: {
    fontSize: 13,
    lineHeight: 19,
  },
});
