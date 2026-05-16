import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAuth } from '../context/AuthContext';

import { AuthNavigator } from './AuthNavigator';
import { AppNavigator } from './AppNavigator';
import { SOSActiveScreen } from '../screens/main/SOSActiveScreen';
import { SOSButtonOverlay } from '../components/sos/SOSButtonOverlay';
import { useSOS } from '../context/SOSContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  // Phase 1 defaults to AppNavigator for development
  const isAuthenticated = true;
  const { isActive } = useSOS();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <Stack.Screen name="App" component={AppNavigator} />
        )}
        <Stack.Screen 
          name="SOSActive" 
          component={SOSActiveScreen} 
          options={{ presentation: 'modal' }} 
        />
      </Stack.Navigator>
      {isAuthenticated && !isActive && <SOSButtonOverlay />}
    </NavigationContainer>
  );
};
