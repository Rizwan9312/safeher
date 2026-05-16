import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../../components/ui/Text';
import { useTheme } from '../../theme/ThemeProvider';

export const PremiumUpgradeScreen = () => {
  const theme = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <Text variant="h1">PremiumUpgradeScreen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
