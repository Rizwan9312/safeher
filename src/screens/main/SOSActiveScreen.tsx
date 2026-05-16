import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useSOS } from '../../context/SOSContext';
import { useUser } from '../../context/UserContext';
import { useNavigation } from '@react-navigation/native';

export const SOSActiveScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const { resolveSOSEvent, cancelSOS } = useSOS();
  const { trustedContacts } = useUser();
  const [countdown, setCountdown] = useState(3);
  const [isAlerting, setIsAlerting] = useState(false);

  const pulseScale = useSharedValue(1);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withTiming(1.05, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );

    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    } else {
      setIsAlerting(true);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const handleResolve = () => {
    Alert.alert(
      "Are you safe?",
      "Please confirm that you are out of danger.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Yes, I'm safe", 
          onPress: async () => {
            await resolveSOSEvent();
            navigation.goBack();
          } 
        }
      ]
    );
  };

  const handleCancel = async () => {
    await cancelSOS();
    navigation.goBack();
  };

  return (
    <Animated.View style={[styles.container, { backgroundColor: theme.colors.danger }, animatedStyle]}>
      <SafeAreaWrapper style={{ backgroundColor: 'transparent' }}>
        <View style={styles.header}>
          <Text variant="h1" color={theme.colors.card} style={{ textAlign: 'center', fontSize: 32 }}>
            SOS ACTIVE
          </Text>
        </View>

        <View style={styles.statusContainer}>
          {!isAlerting ? (
            <Text variant="h1" color={theme.colors.card} style={{ fontSize: 64, textAlign: 'center' }}>
              {countdown}
            </Text>
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Text variant="h2" color={theme.colors.card} style={{ marginBottom: 16 }}>
                Alerting Contacts
              </Text>
              {trustedContacts.map(contact => (
                <Text key={contact.id} variant="body" color={theme.colors.card} style={{ marginBottom: 4 }}>
                  {contact.name} ({contact.phone})
                </Text>
              ))}
              <Text variant="caption" color={theme.colors.card} style={{ marginTop: 16, textAlign: 'center' }}>
                Sharing live location...
              </Text>
            </View>
          )}
        </View>

        <View style={styles.actions}>
          {isAlerting && (
            <>
              <Card style={{ marginBottom: 16, backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)' }}>
                <Text variant="h3" color={theme.colors.card}>Nearest Police Station</Text>
                <Text variant="body" color={theme.colors.card}>Gulberg Police Station (1.2 km)</Text>
                <Button 
                  title="Call 15" 
                  variant="secondary" 
                  onPress={() => {}} 
                  style={{ marginTop: 12, backgroundColor: theme.colors.card }} 
                />
              </Card>

              <Button 
                title="Women's Helpline (1099)" 
                style={{ backgroundColor: theme.colors.safe, marginBottom: 24 }} 
                onPress={() => {}} 
              />
            </>
          )}
        </View>

        <View style={styles.footer}>
          {!isAlerting ? (
            <Button 
              title="CANCEL" 
              variant="secondary" 
              onPress={handleCancel} 
              style={{ backgroundColor: theme.colors.card }}
              textStyle={{ color: theme.colors.danger }}
            />
          ) : (
            <Button 
              title="RESOLVE" 
              variant="secondary" 
              onPress={handleResolve} 
              style={{ backgroundColor: theme.colors.card }}
              textStyle={{ color: theme.colors.textPrimary }}
            />
          )}
        </View>
      </SafeAreaWrapper>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 40,
    marginBottom: 40,
  },
  statusContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  actions: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  footer: {
    padding: 24,
  },
});
