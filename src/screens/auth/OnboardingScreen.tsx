import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';

type OnboardingScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;

const slides = [
  {
    id: '1',
    title: 'Safety Features',
    description: 'Instant SOS alerts, live location tracking, and fake calls at your fingertips.',
  },
  {
    id: '2',
    title: 'Trusted Circle',
    description: 'Add your closest family and friends. They will be notified instantly if you trigger an SOS.',
  },
  {
    id: '3',
    title: 'Privacy Promise',
    description: 'Your location is only shared when you want it to be. You are in control.',
  }
];

export const OnboardingScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<OnboardingScreenNavigationProp>();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleGetStarted = () => {
    navigation.navigate('EmergencyContactSetup');
  };

  return (
    <SafeAreaWrapper style={{ backgroundColor: theme.colors.surface }}>
      <View style={styles.header}>
        <Button 
          title="Skip" 
          variant="ghost" 
          onPress={handleGetStarted} 
          style={{ alignSelf: 'flex-end' }} 
        />
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text variant="h1" style={{ marginBottom: theme.spacing.md, textAlign: 'center' }}>
          {slides[currentIndex].title}
        </Text>
        <Text variant="body" color={theme.colors.textSecondary} style={{ textAlign: 'center' }}>
          {slides[currentIndex].description}
        </Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View 
              key={index} 
              style={[
                styles.dot, 
                { backgroundColor: index === currentIndex ? theme.colors.primary : theme.colors.border }
              ]} 
            />
          ))}
        </View>
        {currentIndex === slides.length - 1 ? (
          <Button title="Get Started" onPress={handleGetStarted} />
        ) : (
          <Button title="Next" onPress={() => setCurrentIndex(prev => Math.min(slides.length - 1, prev + 1))} />
        )}
      </View>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: 16,
  },
  footer: {
    padding: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
