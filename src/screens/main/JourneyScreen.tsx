import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useSOS } from '../../context/SOSContext';

export const JourneyScreen = () => {
  const theme = useTheme();
  const { triggerSOS } = useSOS();
  
  const [isActive, setIsActive] = useState(false);
  const [destination, setDestination] = useState('');
  const [durationStr, setDurationStr] = useState('');
  
  const [timeRemaining, setTimeRemaining] = useState(0); // in seconds
  const [checkInCountdown, setCheckInCountdown] = useState(0); // in seconds

  const CHECK_IN_INTERVAL = 10 * 60; // 10 minutes default

  const handleStart = () => {
    const durationMins = parseInt(durationStr);
    if (!destination || isNaN(durationMins)) return;
    
    setTimeRemaining(durationMins * 60);
    setCheckInCountdown(CHECK_IN_INTERVAL);
    setIsActive(true);
  };

  const handleCheckIn = () => {
    setCheckInCountdown(CHECK_IN_INTERVAL);
  };

  const handleEnd = () => {
    setIsActive(false);
    setTimeRemaining(0);
    setCheckInCountdown(0);
    setDestination('');
    setDurationStr('');
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive) {
      timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleEnd();
            return 0;
          }
          return prev - 1;
        });
        
        setCheckInCountdown(prev => {
          if (prev <= 1) {
            triggerSOS('Missed check-in');
            handleEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 24, paddingBottom: 100 }}>
        <Text variant="h1" style={{ marginBottom: 24 }}>Journey Tracking</Text>
        
        {!isActive ? (
          <View>
            <Text variant="body" color={theme.colors.textSecondary} style={{ marginBottom: 24 }}>
              Let your Trusted Circle know where you are going and when you expect to arrive. If you don't check in, they will be notified.
            </Text>

            <Input 
              placeholder="Destination" 
              value={destination}
              onChangeText={setDestination}
              style={{ marginBottom: 16 }}
            />
            
            <Input 
              placeholder="Expected Duration (minutes)" 
              keyboardType="number-pad"
              value={durationStr}
              onChangeText={setDurationStr}
              style={{ marginBottom: 24 }}
            />

            <Button 
              title="Start Tracking" 
              onPress={handleStart}
              disabled={!destination || !durationStr}
            />
          </View>
        ) : (
          <View>
            <Card style={{ marginBottom: 24, backgroundColor: theme.colors.card, borderColor: theme.colors.primary }}>
              <Text variant="h3" style={{ marginBottom: 8 }}>Heading to: {destination}</Text>
              
              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Text variant="caption" color={theme.colors.textSecondary}>ETA</Text>
                  <Text variant="h2" color={theme.colors.primary}>{formatTime(timeRemaining)}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.stat}>
                  <Text variant="caption" color={theme.colors.textSecondary}>Next Check-in</Text>
                  <Text variant="h2" color={checkInCountdown < 60 ? theme.colors.danger : theme.colors.warning}>
                    {formatTime(checkInCountdown)}
                  </Text>
                </View>
              </View>
            </Card>

            <Button 
              title="I'm OK - Check In" 
              onPress={handleCheckIn}
              style={{ marginBottom: 16, backgroundColor: theme.colors.safe }}
            />
            
            <Button 
              title="End Journey" 
              variant="secondary"
              onPress={handleEnd}
              style={{ marginBottom: 24 }}
            />

            <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center' }}>
              If you fail to check in within the countdown limit, an SOS will be automatically triggered to your Trusted Circle.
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
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
  }
});
