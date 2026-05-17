import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { mockEvidence, mockStorageUsedBytes, mockStorageLimitBytes } from '../../mocks/evidence.mock';
import { EvidenceDocument } from '../../types';
import { formatFileSize, formatDuration, formatDateTime } from '../../utils/format.utils';

export const EvidenceVaultScreen = () => {
  const theme = useTheme();
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [evidenceList] = useState<EvidenceDocument[]>(mockEvidence);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRecording]);

  const handleToggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setElapsedSeconds(0);
    } else {
      setIsRecording(true);
    }
  };

  const storagePercent = Math.round((mockStorageUsedBytes / mockStorageLimitBytes) * 100);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'audio': return '🎙️';
      case 'video': return '📹';
      case 'photo': return '📷';
      default: return '📄';
    }
  };

  const formatElapsed = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text variant="h1" style={{ marginBottom: 8 }}>Evidence Vault</Text>
        <Text variant="body" color={theme.colors.textSecondary} style={{ marginBottom: 24 }}>
          Securely record and store evidence. All files are encrypted.
        </Text>

        {/* Recording Control */}
        <Card style={[styles.recordCard, isRecording ? { borderColor: theme.colors.danger, borderWidth: 2 } : {}]}>
          <View style={styles.recordRow}>
            <View style={{ flex: 1 }}>
              <Text variant="h3">{isRecording ? 'Recording Active' : 'Start Recording'}</Text>
              {isRecording && (
                <View style={styles.recordingInfo}>
                  <View style={[styles.recordingDot, { backgroundColor: theme.colors.danger }]} />
                  <Text variant="h2" color={theme.colors.danger} style={{ marginLeft: 8 }}>
                    {formatElapsed(elapsedSeconds)}
                  </Text>
                </View>
              )}
              {!isRecording && (
                <Text variant="caption" color={theme.colors.textSecondary}>
                  Tap to start audio recording
                </Text>
              )}
            </View>
            <TouchableOpacity
              style={[
                styles.recordButton,
                { backgroundColor: isRecording ? theme.colors.danger : theme.colors.primary },
              ]}
              onPress={handleToggleRecording}
              activeOpacity={0.8}
            >
              <Text style={{ fontSize: 24 }}>{isRecording ? '⏹️' : '⏺️'}</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Storage Meter */}
        <Card style={styles.storageCard}>
          <View style={styles.storageHeader}>
            <Text variant="body" style={{ fontWeight: '600' }}>Storage Used</Text>
            <Text variant="caption" color={theme.colors.textSecondary}>
              {formatFileSize(mockStorageUsedBytes)} / {formatFileSize(mockStorageLimitBytes)}
            </Text>
          </View>
          <View style={styles.storageBarBg}>
            <View
              style={[
                styles.storageBarFill,
                {
                  width: `${storagePercent}%`,
                  backgroundColor: storagePercent > 80 ? theme.colors.danger : theme.colors.primary,
                },
              ]}
            />
          </View>
          <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 4 }}>
            {storagePercent}% used
          </Text>
        </Card>

        {/* Evidence List */}
        <Text variant="h3" style={{ marginTop: 24, marginBottom: 16 }}>Saved Evidence</Text>
        {evidenceList.map(item => (
          <Card key={item.id} style={styles.evidenceCard}>
            <View style={styles.evidenceRow}>
              <View style={styles.evidenceIcon}>
                <Text style={{ fontSize: 24 }}>{getTypeIcon(item.type)}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={styles.evidenceHeader}>
                  <Text variant="body" style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                    {item.type} Recording
                  </Text>
                  <View style={styles.encryptedBadge}>
                    <Text style={{ fontSize: 10 }}>🔒</Text>
                    <Text variant="caption" color={theme.colors.safe} style={{ marginLeft: 2, fontSize: 10 }}>
                      Encrypted
                    </Text>
                  </View>
                </View>
                <Text variant="caption" color={theme.colors.textSecondary}>
                  {formatDateTime(item.createdAt)}
                </Text>
                <View style={styles.evidenceMeta}>
                  <Text variant="caption" color={theme.colors.textSecondary}>
                    {formatDuration(item.durationSeconds)}
                  </Text>
                  <Text variant="caption" color={theme.colors.textSecondary}> · </Text>
                  <Text variant="caption" color={theme.colors.textSecondary}>
                    {formatFileSize(item.fileSize)}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        ))}

        {evidenceList.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={{ fontSize: 40, marginBottom: 12 }}>🔐</Text>
            <Text variant="body" color={theme.colors.textSecondary} style={{ textAlign: 'center' }}>
              No evidence recorded yet. Tap the record button above to start capturing audio evidence.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  recordCard: {
    marginBottom: 16,
  },
  recordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recordingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  recordButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  storageCard: {
    marginBottom: 8,
  },
  storageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  storageBarBg: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  storageBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  evidenceCard: {
    marginBottom: 12,
  },
  evidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  evidenceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  evidenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  encryptedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: 'rgba(56, 142, 60, 0.1)',
  },
  evidenceMeta: {
    flexDirection: 'row',
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 32,
  },
});
