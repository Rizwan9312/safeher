import React, { useState, useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from '../../types/navigation';
import { Text } from '../../components/ui/Text';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useAuth } from '../../context/AuthContext';

type OTPVerificationRouteProp = RouteProp<AuthStackParamList, 'OTPVerification'>;

export const OTPVerificationScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute<OTPVerificationRouteProp>();
  const { phone } = route.params;
  const { login, isLoading } = useAuth();
  
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(c => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleVerify = async () => {
    if (otp.length < 6) return;
    setError('');
    const success = await login(phone, otp);
    if (!success) {
      setError('Invalid verification code');
    }
  };

  const handleResend = () => {
    setCountdown(60);
  };

  return (
    <SafeAreaWrapper>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text variant="h1" style={{ marginBottom: theme.spacing.sm }}>Verify your number</Text>
          <Text variant="body" color={theme.colors.textSecondary}>
            Enter the 6-digit code we sent to {phone}
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            placeholder="123456"
            keyboardType="number-pad"
            maxLength={6}
            value={otp}
            onChangeText={(text) => {
              setOtp(text.replace(/[^0-9]/g, ''));
              if (error) setError('');
            }}
            error={error}
            style={{ textAlign: 'center', fontSize: 24, letterSpacing: 8 }}
          />
          <TouchableOpacity 
            onPress={handleResend} 
            disabled={countdown > 0}
            style={styles.resendContainer}
          >
            <Text 
              variant="body" 
              color={countdown > 0 ? theme.colors.textSecondary : theme.colors.primary}
              style={{ fontWeight: '600' }}
            >
              {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend code'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Button 
            title="Verify" 
            onPress={handleVerify} 
            disabled={otp.length !== 6 || isLoading}
            isLoading={isLoading}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    marginTop: 40,
    marginBottom: 40,
  },
  form: {
    flex: 1,
  },
  resendContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  footer: {
    paddingBottom: 24,
  },
});
