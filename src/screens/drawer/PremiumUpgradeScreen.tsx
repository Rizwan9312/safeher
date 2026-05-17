import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';

interface FeatureRow {
  feature: string;
  free: string | boolean;
  premium: string | boolean;
}

const FEATURES: FeatureRow[] = [
  { feature: 'SOS Panic Button', free: true, premium: true },
  { feature: 'Trusted Contacts', free: '3 contacts', premium: '10 contacts' },
  { feature: 'Journey Tracking', free: true, premium: true },
  { feature: 'Community Feed', free: true, premium: true },
  { feature: 'Evidence Vault', free: '500 MB', premium: '5 GB' },
  { feature: 'Fake Call', free: false, premium: true },
  { feature: 'Safe Route Planner', free: false, premium: true },
  { feature: 'Crime Heatmap', free: false, premium: true },
  { feature: 'Following Detection', free: false, premium: true },
  { feature: 'Stealth Mode', free: false, premium: true },
  { feature: 'Priority Support', free: false, premium: true },
];

export const PremiumUpgradeScreen = () => {
  const theme = useTheme();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('annual');

  const renderFeatureValue = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return (
        <Text variant="body" color={value ? theme.colors.safe : theme.colors.textSecondary}>
          {value ? '✓' : '—'}
        </Text>
      );
    }
    return <Text variant="caption" color={theme.colors.textSecondary}>{value}</Text>;
  };

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={{ fontSize: 40, marginBottom: 8 }}>👑</Text>
          <Text variant="h1" style={{ textAlign: 'center' }}>Upgrade to Premium</Text>
          <Text variant="body" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginTop: 8 }}>
            Unlock the full safety ecosystem and protect yourself and your loved ones.
          </Text>
        </View>

        {/* Plan Selection */}
        <View style={styles.planRow}>
          <TouchableOpacity
            style={[
              styles.planCard,
              {
                borderColor: selectedPlan === 'monthly' ? theme.colors.primary : theme.colors.border,
                backgroundColor: selectedPlan === 'monthly' ? theme.colors.primaryLight : theme.colors.card,
              },
            ]}
            onPress={() => setSelectedPlan('monthly')}
          >
            <Text variant="h3" style={{ marginBottom: 4 }}>Monthly</Text>
            <Text variant="h2" color={theme.colors.primary}>Rs. 499</Text>
            <Text variant="caption" color={theme.colors.textSecondary}>/month</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.planCard,
              {
                borderColor: selectedPlan === 'annual' ? theme.colors.primary : theme.colors.border,
                backgroundColor: selectedPlan === 'annual' ? theme.colors.primaryLight : theme.colors.card,
              },
            ]}
            onPress={() => setSelectedPlan('annual')}
          >
            <View style={[styles.popularBadge, { backgroundColor: theme.colors.primary }]}>
              <Text variant="caption" color={theme.colors.card} style={{ fontWeight: '700', fontSize: 9 }}>
                MOST POPULAR
              </Text>
            </View>
            <Text variant="h3" style={{ marginBottom: 4, marginTop: 8 }}>Annual</Text>
            <Text variant="h2" color={theme.colors.primary}>Rs. 3,999</Text>
            <Text variant="caption" color={theme.colors.textSecondary}>/year</Text>
            <View style={[styles.saveBadge, { backgroundColor: theme.colors.safe }]}>
              <Text variant="caption" color={theme.colors.card} style={{ fontWeight: '700', fontSize: 10 }}>
                Save 33%
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Free Trial CTA */}
        <Button
          title="Start 7-Day Free Trial"
          onPress={() => {}}
          style={{ marginBottom: 8 }}
        />
        <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginBottom: 24 }}>
          No charge during trial. Cancel anytime.
        </Text>

        {/* Feature Comparison */}
        <Card style={styles.comparisonCard}>
          <Text variant="h3" style={{ marginBottom: 16 }}>Feature Comparison</Text>

          {/* Header Row */}
          <View style={[styles.compRow, { borderBottomWidth: 2, borderBottomColor: theme.colors.border, paddingBottom: 12 }]}>
            <Text variant="body" style={{ flex: 2, fontWeight: '600' }}>Feature</Text>
            <Text variant="caption" style={{ flex: 1, textAlign: 'center', fontWeight: '600' }}>Free</Text>
            <Text variant="caption" color={theme.colors.primary} style={{ flex: 1, textAlign: 'center', fontWeight: '700' }}>
              Premium
            </Text>
          </View>

          {/* Feature Rows */}
          {FEATURES.map((item, index) => (
            <View key={index} style={styles.compRow}>
              <Text variant="caption" style={{ flex: 2 }}>{item.feature}</Text>
              <View style={{ flex: 1, alignItems: 'center' }}>
                {renderFeatureValue(item.free)}
              </View>
              <View style={{ flex: 1, alignItems: 'center' }}>
                {renderFeatureValue(item.premium)}
              </View>
            </View>
          ))}
        </Card>

        {/* Payment Methods */}
        <Text variant="h3" style={{ marginTop: 24, marginBottom: 12, textAlign: 'center' }}>
          Payment Methods
        </Text>
        <View style={styles.paymentRow}>
          <View style={styles.paymentIcon}>
            <Text style={{ fontSize: 20 }}>📱</Text>
            <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 4, fontSize: 9 }}>
              JazzCash
            </Text>
          </View>
          <View style={styles.paymentIcon}>
            <Text style={{ fontSize: 20 }}>📲</Text>
            <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 4, fontSize: 9 }}>
              Easypaisa
            </Text>
          </View>
          <View style={styles.paymentIcon}>
            <Text style={{ fontSize: 20 }}>💳</Text>
            <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 4, fontSize: 9 }}>
              Credit Card
            </Text>
          </View>
          <View style={styles.paymentIcon}>
            <Text style={{ fontSize: 20 }}>🅖</Text>
            <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 4, fontSize: 9 }}>
              Google Pay
            </Text>
          </View>
        </View>

        <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginTop: 24 }}>
          Prices shown in Pakistani Rupees (PKR). Subscription renews automatically unless cancelled 24 hours before the renewal date.
        </Text>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  planRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  planCard: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    position: 'relative',
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  saveBadge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  comparisonCard: {
    marginBottom: 16,
  },
  compRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  paymentIcon: {
    alignItems: 'center',
    width: 56,
  },
});
