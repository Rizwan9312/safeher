import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  Easing,
  interpolateColor,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme/ThemeProvider';

interface SOSButtonProps {
  onTrigger: () => void;
  size?: number;
}

export const SOSButton: React.FC<SOSButtonProps> = ({ onTrigger, size = 96 }) => {
  const theme = useTheme();
  
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.5);

  React.useEffect(() => {
    pulseScale.value = withRepeat(
      withTiming(1.3, { duration: 1500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    pulseOpacity.value = withRepeat(
      withTiming(0, { duration: 1500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  const progress = useSharedValue(0);
  
  const handleTrigger = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    onTrigger();
  };

  const pan = Gesture.LongPress()
    .minDuration(3000)
    .onBegin(() => {
      progress.value = withTiming(1, { duration: 3000, easing: Easing.linear });
    })
    .onEnd((e, success) => {
      if (success) {
        runOnJS(handleTrigger)();
      } else {
        progress.value = withSpring(0);
      }
    })
    .onFinalize(() => {
      if (progress.value < 1) {
        progress.value = withSpring(0);
      }
    });

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ scale: progress.value }],
    opacity: progress.value,
  }));

  const textStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      progress.value,
      [0, 1],
      [theme.colors.danger, '#FFFFFF']
    );
    return { color };
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.pulseRing,
          { width: size, height: size, borderRadius: size / 2, backgroundColor: theme.colors.danger },
          pulseStyle,
        ]}
      />
      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            styles.button,
            { width: size, height: size, borderRadius: size / 2, borderColor: theme.colors.danger, backgroundColor: theme.colors.card },
          ]}
        >
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: theme.colors.danger, borderRadius: size / 2 },
              fillStyle,
            ]}
          />
          <Animated.Text style={[theme.typography.h1, { fontWeight: '700' }, textStyle]}>
            SOS
          </Animated.Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseRing: {
    position: 'absolute',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#D32F2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
