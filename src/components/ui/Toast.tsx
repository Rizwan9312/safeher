import React, { useEffect } from 'react';
import { StyleSheet, Animated } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { Text } from './Text';

interface ToastProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
  type?: 'success' | 'error' | 'info';
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, visible, onDismiss, type = 'info', duration = 3000 }) => {
  const theme = useTheme();
  const opacity = new Animated.Value(0);

  useEffect(() => {
    if (visible) {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

      const timer = setTimeout(() => {
        hideToast();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  const hideToast = () => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      onDismiss();
    });
  };

  if (!visible) return null;

  let backgroundColor = theme.colors.primaryDark;
  if (type === 'success') backgroundColor = theme.colors.safe;
  if (type === 'error') backgroundColor = theme.colors.danger;

  return (
    <Animated.View style={[styles.container, { backgroundColor, borderRadius: theme.radius.md, opacity }]}>
      <Text variant="body" color={theme.colors.card}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    zIndex: 9999,
  },
});
