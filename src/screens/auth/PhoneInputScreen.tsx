import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation';
import { Text } from '../../components/ui/Text';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { validatePakistaniPhone, formatE164 } from '../../utils/phone.utils';

type PhoneInputScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'PhoneInput'>;

export const PhoneInputScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<PhoneInputScreenNavigationProp>();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
    const formatted = formatE164(phone);
    if (!validatePakistaniPhone(formatted)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    navigation.navigate('OTPVerification', { phone: formatted });
  };

  const isValid = phone.length >= 10;

  return (
    <SafeAreaWrapper>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <Text variant="h1" style={{ marginBottom: theme.spacing.sm }}>Enter your phone number</Text>
          <Text variant="body" color={theme.colors.textSecondary}>
            We'll send you a 6-digit verification code.
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <View style={[styles.countryCode, { borderColor: error ? theme.colors.danger : theme.colors.border, backgroundColor: theme.colors.surface, borderRadius: theme.radius.sm }]}>
              <Text variant="body" style={{ fontWeight: '600' }}>+92</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Input
                placeholder="300 1234567"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={(text) => {
                  setPhone(text.replace(/[^0-9]/g, ''));
                  if (error) setError('');
                }}
                error={error}
                maxLength={10}
              />
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Button 
            title="Continue" 
            onPress={handleContinue} 
            disabled={!isValid}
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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  countryCode: {
    height: 48,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginRight: 12,
  },
  footer: {
    paddingBottom: 24,
  },
});
