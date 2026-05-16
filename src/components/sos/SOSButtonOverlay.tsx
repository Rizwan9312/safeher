import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSOS } from '../../context/SOSContext';
import { SOSButton } from './SOSButton';

export const SOSButtonOverlay = () => {
  const { triggerSOS } = useSOS();
  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.wrapper}>
        <SOSButton onTrigger={() => triggerSOS('button')} size={64} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingBottom: 80, // Above tab bar
    paddingRight: 24,
    zIndex: 9999,
  },
  wrapper: {
    width: 64,
    height: 64,
  }
});
