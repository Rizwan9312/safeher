import React from 'react';
import { View, StyleSheet, ViewStyle, Image } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { Text } from './Text';

interface AvatarProps {
  initials: string;
  uri?: string;
  isOnline?: boolean;
  size?: number;
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({ initials, uri, isOnline = false, size = 48, style }) => {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: theme.colors.primaryLight,
        },
        style,
      ]}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
          }}
        />
      ) : (
        <Text variant="body" style={{ fontWeight: '600', color: theme.colors.primaryDark, fontSize: size * 0.35 }}>
          {initials.substring(0, 2).toUpperCase()}
        </Text>
      )}
      {isOnline && (
        <View
          style={[
            styles.onlineIndicator,
            {
              backgroundColor: theme.colors.safe,
              borderColor: theme.colors.card,
              width: size * 0.25,
              height: size * 0.25,
              borderRadius: size * 0.125,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});
