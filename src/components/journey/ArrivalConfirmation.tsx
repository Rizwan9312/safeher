import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Text } from '../ui/Text';
import { Button } from '../ui/Button';
import { useTheme } from '../../theme/ThemeProvider';

interface ArrivalConfirmationProps {
  destination: string;
  onDismiss: () => void;
}

export const ArrivalConfirmation: React.FC<ArrivalConfirmationProps> = ({
  destination,
  onDismiss,
}) => {
  const theme = useTheme();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const checkScale = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 300 });
    scale.value = withSpring(1, { damping: 12, stiffness: 100 });
    checkScale.value = withSequence(
      withTiming(0, { duration: 300 }),
      withSpring(1, { damping: 8, stiffness: 120 })
    );
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  return (
    <View style={styles.overlay}>
      <Animated.View style={[styles.container, { backgroundColor: theme.colors.card }, containerStyle]}>
        <Animated.View style={[styles.checkCircle, { backgroundColor: theme.colors.safe }, checkStyle]}>
          <Text style={{ fontSize: 48, color: '#fff' }}>✓</Text>
        </Animated.View>

        <Text variant="h1" style={{ textAlign: 'center', marginTop: 24, marginBottom: 8 }}>
          You've Arrived! 🎉
        </Text>

        <Text variant="body" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginBottom: 8 }}>
          Safely arrived at
        </Text>

        <Text variant="h3" color={theme.colors.primary} style={{ textAlign: 'center', marginBottom: 24 }}>
          {destination}
        </Text>

        <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginBottom: 24 }}>
          Your trusted contacts have been notified that you arrived safely.
        </Text>

        <Button
          title="Done"
          onPress={onDismiss}
          style={{ backgroundColor: theme.colors.safe, alignSelf: 'stretch' }}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 24,
    zIndex: 999,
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
  checkCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
