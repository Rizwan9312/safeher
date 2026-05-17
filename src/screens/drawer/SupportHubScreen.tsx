import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { pakistanHelplines, legalRightsFAQ, selfDefenseTips } from '../../mocks/helplines.mock';

export const SupportHubScreen = () => {
  const theme = useTheme();
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const handleCall = (number: string) => {
    Linking.openURL(`tel:${number}`);
  };

  const primaryHelplines = pakistanHelplines.filter(h => h.isPrimary);
  const otherHelplines = pakistanHelplines.filter(h => !h.isPrimary);

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text variant="h1" style={{ marginBottom: 8 }}>Support Hub</Text>
        <Text variant="body" color={theme.colors.textSecondary} style={{ marginBottom: 24 }}>
          Emergency contacts, legal resources, and safety information.
        </Text>

        {/* Emergency Helplines */}
        <Text variant="h3" style={{ marginBottom: 16 }}>🚨 Emergency Helplines</Text>
        {primaryHelplines.map(helpline => (
          <Card key={helpline.id} style={styles.helplineCard}>
            <View style={styles.helplineRow}>
              <View style={styles.helplineInfo}>
                <View style={styles.helplineHeader}>
                  <Text style={{ fontSize: 24 }}>{helpline.icon}</Text>
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text variant="h3">{helpline.service}</Text>
                    <Text variant="caption" color={theme.colors.textSecondary}>{helpline.hours}</Text>
                  </View>
                </View>
                <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 8 }}>
                  {helpline.description}
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.callButton, { backgroundColor: theme.colors.safe }]}
                onPress={() => handleCall(helpline.number)}
              >
                <Text variant="body" color={theme.colors.card} style={{ fontWeight: '700' }}>
                  📞 {helpline.number}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}

        {/* Other Helplines */}
        <Text variant="h3" style={{ marginTop: 24, marginBottom: 16 }}>📋 Other Resources</Text>
        {otherHelplines.map(helpline => (
          <Card key={helpline.id} style={styles.helplineCard}>
            <View style={styles.helplineRow}>
              <View style={styles.helplineInfo}>
                <View style={styles.helplineHeader}>
                  <Text style={{ fontSize: 20 }}>{helpline.icon}</Text>
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text variant="body" style={{ fontWeight: '600' }}>{helpline.service}</Text>
                    <Text variant="caption" color={theme.colors.textSecondary}>{helpline.hours}</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.callButtonSmall, { borderColor: theme.colors.safe }]}
                onPress={() => handleCall(helpline.number)}
              >
                <Text variant="caption" color={theme.colors.safe} style={{ fontWeight: '600' }}>
                  Call {helpline.number}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}

        {/* Legal Rights FAQ */}
        <Text variant="h3" style={{ marginTop: 24, marginBottom: 16 }}>⚖️ Know Your Rights</Text>
        {legalRightsFAQ.map(item => (
          <Card key={item.id} style={styles.faqCard}>
            <TouchableOpacity
              onPress={() => setExpandedFAQ(expandedFAQ === item.id ? null : item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.faqHeader}>
                <Text variant="body" style={{ fontWeight: '600', flex: 1 }}>{item.title}</Text>
                <Text style={{ fontSize: 16 }}>{expandedFAQ === item.id ? '▲' : '▼'}</Text>
              </View>
            </TouchableOpacity>
            {expandedFAQ === item.id && (
              <Text variant="body" color={theme.colors.textSecondary} style={{ marginTop: 12, lineHeight: 22 }}>
                {item.content}
              </Text>
            )}
          </Card>
        ))}

        {/* Self Defense Tips */}
        <Text variant="h3" style={{ marginTop: 24, marginBottom: 16 }}>💪 Safety Tips</Text>
        {selfDefenseTips.map(tip => (
          <Card key={tip.id} style={styles.tipCard}>
            <View style={styles.tipRow}>
              <Text style={{ fontSize: 28 }}>{tip.icon}</Text>
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text variant="body" style={{ fontWeight: '600', marginBottom: 4 }}>{tip.title}</Text>
                <Text variant="caption" color={theme.colors.textSecondary} style={{ lineHeight: 18 }}>
                  {tip.tip}
                </Text>
              </View>
            </View>
          </Card>
        ))}

        {/* Crisis AI Chat Placeholder */}
                <Card style={{ marginTop: 24, marginBottom: 16, borderWidth: 1, backgroundColor: theme.colors.primaryLight, borderColor: theme.colors.primary }}>
          <Text style={{ fontSize: 28, textAlign: 'center', marginBottom: 8 }}>🤖</Text>
          <Text variant="h3" style={{ textAlign: 'center', marginBottom: 4 }}>Crisis AI Assistant</Text>
          <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginBottom: 16 }}>
            Get instant guidance during emergencies with our AI-powered assistant.
          </Text>
          <Button
            title="Coming Soon in Phase 3"
            variant="ghost"
            onPress={() => {}}
            disabled
            style={{ borderColor: theme.colors.primary }}
          />
        </Card>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  helplineCard: {
    marginBottom: 12,
  },
  helplineRow: {
    flexDirection: 'column',
  },
  helplineInfo: {
    flex: 1,
    marginBottom: 12,
  },
  helplineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  callButton: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  callButtonSmall: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  faqCard: {
    marginBottom: 8,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tipCard: {
    marginBottom: 12,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  aiCard: {
    marginTop: 24,
    marginBottom: 16,
    borderWidth: 1,
  },
});
