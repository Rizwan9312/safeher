import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Text } from '../ui/Text';
import { Button } from '../ui/Button';
import { useTheme } from '../../theme/ThemeProvider';

interface CheckInPromptProps {
  visible: boolean;
  onCheckIn: () => void;
  onTimeout: () => void;
  countdownSeconds?: number;
}

export const CheckInPrompt: React.FC<CheckInPromptProps> = ({
  visible,
  onCheckIn,
  onTimeout,
  countdownSeconds = 15,
}) => {
  const theme = useTheme();
  const [remaining, setRemaining] = useState(countdownSeconds);
  const progress = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      setRemaining(countdownSeconds);
      progress.value = 0;
      progress.value = withTiming(1, {
        duration: countdownSeconds * 1000,
        easing: Easing.linear,
      });
    }
  }, [visible]);

  useEffect(() => {
    if (!visible) return;

    const timer = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [visible]);

  const ringStyle = useAnimatedStyle(() => ({
    borderColor: remaining <= 5 ? '#D32F2F' : '#F57C00',
    borderWidth: 6,
    transform: [{ rotate: `${progress.value * 360}deg` }],
  }));

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
          <Text variant="h2" style={{ textAlign: 'center', marginBottom: 8 }}>
            Are you safe?
          </Text>
          <Text variant="body" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginBottom: 24 }}>
            Tap below to confirm you're OK. SOS will trigger automatically if you don't respond.
          </Text>

          <Animated.View style={[styles.countdownRing, ringStyle]}>
            <Text
              variant="h1"
              color={remaining <= 5 ? theme.colors.danger : theme.colors.warning}
              style={{ fontSize: 48 }}
            >
              {remaining}
            </Text>
          </Animated.View>

          <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginTop: 16, marginBottom: 24 }}>
            Auto-SOS in {remaining} seconds
          </Text>

          <Button
            title="✓ I'm Safe"
            onPress={onCheckIn}
            style={{ backgroundColor: theme.colors.safe, marginBottom: 12 }}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 24,
  },
  container: {
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  countdownRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
