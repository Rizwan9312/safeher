import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Modal, Vibration } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';

const DELAY_OPTIONS = [
  { label: 'Now', value: 0 },
  { label: '30 sec', value: 30 },
  { label: '1 min', value: 60 },
  { label: '2 min', value: 120 },
];

export const FakeCallScreen = () => {
  const theme = useTheme();

  const [callerName, setCallerName] = useState('Ammi');
  const [callerNumber, setCallerNumber] = useState('+92 300 7654321');
  const [selectedDelay, setSelectedDelay] = useState(0);
  const [isScheduled, setIsScheduled] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showIncomingCall, setShowIncomingCall] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Countdown to fake call
  useEffect(() => {
    if (isScheduled && countdown > 0) {
      timerRef.current = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (isScheduled && countdown === 0) {
      setIsScheduled(false);
      setShowIncomingCall(true);
      Vibration.vibrate([0, 500, 200, 500, 200, 500]);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isScheduled, countdown]);

  // Call duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  const handleTrigger = () => {
    if (selectedDelay === 0) {
      setShowIncomingCall(true);
      Vibration.vibrate([0, 500, 200, 500]);
    } else {
      setCountdown(selectedDelay);
      setIsScheduled(true);
    }
  };

  const handleAnswer = () => {
    setShowIncomingCall(false);
    setIsCallActive(true);
    setCallDuration(0);
  };

  const handleDecline = () => {
    setShowIncomingCall(false);
    Vibration.cancel();
  };

  const handleEndCall = () => {
    setIsCallActive(false);
    setCallDuration(0);
  };

  const handleCancel = () => {
    setIsScheduled(false);
    setCountdown(0);
  };

  const formatCallTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text variant="h1" style={{ marginBottom: 8 }}>Fake Call</Text>
        <Text variant="body" color={theme.colors.textSecondary} style={{ marginBottom: 24 }}>
          Simulate an incoming call to safely exit uncomfortable situations.
        </Text>

        {/* Caller Details */}
        <Card style={{ marginBottom: 16 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>Caller Details</Text>
          <Input
            label="Caller Name"
            value={callerName}
            onChangeText={setCallerName}
            placeholder="Enter caller name"
            style={{ marginBottom: 12 }}
          />
          <Input
            label="Caller Number"
            value={callerNumber}
            onChangeText={setCallerNumber}
            placeholder="+92 XXX XXXXXXX"
            keyboardType="phone-pad"
          />
        </Card>

        {/* Delay Selection */}
        <Card style={{ marginBottom: 24 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>Call Delay</Text>
          <View style={styles.delayGrid}>
            {DELAY_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.delayChip,
                  {
                    backgroundColor: selectedDelay === option.value ? theme.colors.primary : theme.colors.surface,
                    borderColor: selectedDelay === option.value ? theme.colors.primary : theme.colors.border,
                  },
                ]}
                onPress={() => setSelectedDelay(option.value)}
              >
                <Text
                  variant="body"
                  color={selectedDelay === option.value ? theme.colors.card : theme.colors.textPrimary}
                  style={{ fontWeight: '600' }}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Trigger / Countdown */}
        {isScheduled ? (
          <Card style={{ marginBottom: 16, borderColor: theme.colors.primary, borderWidth: 1 }}>
            <View style={{ alignItems: 'center', paddingVertical: 16 }}>
              <Text variant="caption" color={theme.colors.textSecondary}>Call incoming in</Text>
              <Text variant="h1" color={theme.colors.primary} style={{ fontSize: 48, marginVertical: 8 }}>
                {countdown}s
              </Text>
              <Button title="Cancel" variant="ghost" onPress={handleCancel} />
            </View>
          </Card>
        ) : (
          <Button
            title={`📞 Call me ${selectedDelay === 0 ? 'now' : `in ${DELAY_OPTIONS.find(d => d.value === selectedDelay)?.label}`}`}
            onPress={handleTrigger}
            style={{ marginBottom: 16 }}
          />
        )}

        <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center' }}>
          The call will appear as a realistic incoming call overlay. Use it to excuse yourself from any situation.
        </Text>
      </ScrollView>

      {/* Incoming Call Modal */}
      <Modal visible={showIncomingCall} animationType="slide" transparent={false}>
        <View style={[styles.incomingCallContainer, { backgroundColor: '#1A1A2E' }]}>
          <View style={styles.callerInfo}>
            <View style={[styles.callerAvatar, { backgroundColor: theme.colors.primary }]}>
              <Text style={{ fontSize: 36, color: '#fff' }}>
                {callerName.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text variant="h1" color="#fff" style={{ marginTop: 20, fontSize: 28 }}>{callerName}</Text>
            <Text variant="body" color="rgba(255,255,255,0.7)" style={{ marginTop: 4 }}>{callerNumber}</Text>
            <Text variant="body" color="rgba(255,255,255,0.5)" style={{ marginTop: 8 }}>Incoming Call...</Text>
          </View>

          <View style={styles.callActions}>
            <TouchableOpacity
              style={[styles.callActionButton, { backgroundColor: '#FF3B30' }]}
              onPress={handleDecline}
            >
              <Text style={{ fontSize: 28 }}>📵</Text>
              <Text variant="caption" color="#fff" style={{ marginTop: 4 }}>Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.callActionButton, { backgroundColor: '#34C759' }]}
              onPress={handleAnswer}
            >
              <Text style={{ fontSize: 28 }}>📞</Text>
              <Text variant="caption" color="#fff" style={{ marginTop: 4 }}>Answer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Active Call Modal */}
      <Modal visible={isCallActive} animationType="fade" transparent={false}>
        <View style={[styles.incomingCallContainer, { backgroundColor: '#1A1A2E' }]}>
          <View style={styles.callerInfo}>
            <View style={[styles.callerAvatar, { backgroundColor: theme.colors.primary }]}>
              <Text style={{ fontSize: 36, color: '#fff' }}>
                {callerName.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text variant="h1" color="#fff" style={{ marginTop: 20, fontSize: 28 }}>{callerName}</Text>
            <Text variant="body" color="rgba(255,255,255,0.7)" style={{ marginTop: 4 }}>
              {formatCallTime(callDuration)}
            </Text>
          </View>

          <View style={styles.callActions}>
            <TouchableOpacity
              style={[styles.callActionButton, { backgroundColor: '#FF3B30', width: 72, height: 72, borderRadius: 36 }]}
              onPress={handleEndCall}
            >
              <Text style={{ fontSize: 28 }}>📵</Text>
              <Text variant="caption" color="#fff" style={{ marginTop: 2 }}>End</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  delayGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  delayChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  incomingCallContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 80,
  },
  callerInfo: {
    alignItems: 'center',
    paddingTop: 60,
  },
  callerAvatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 60,
    paddingBottom: 40,
  },
  callActionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
