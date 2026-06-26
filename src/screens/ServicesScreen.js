import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer, ServiceCard, SectionTitle } from '../components';
import { services, brand } from '../constants/data';
import { spacing } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function ServicesScreen() {
  const { colors } = useTheme();

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Serviços</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Tudo o que a {brand.name} oferece para você
        </Text>
      </View>

      <SectionTitle title="Nossos produtos" subtitle="Explore as soluções financeiras disponíveis" style={styles.section} />

      <View style={styles.list}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon}
            name={service.name}
            description={service.description}
            onPress={() => {}}
          />
        ))}
      </View>

      <View style={[styles.banner, { backgroundColor: 'rgba(130,10,209,0.12)' }]}>
        <Text style={[styles.bannerTitle, { color: colors.primary }]}>Novidade</Text>
        <Text style={[styles.bannerText, { color: colors.text }]}>
          Abra sua conta em menos de 5 minutos e comece a usar todos os serviços gratuitamente.
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: spacing.md,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    marginTop: 4,
    lineHeight: 22,
  },
  section: {
    marginTop: spacing.sm,
  },
  list: {
    marginTop: spacing.xs,
  },
  banner: {
    marginTop: spacing.lg,
    padding: spacing.lg,
    borderRadius: 16,
  },
  bannerTitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  bannerText: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '500',
  },
});
