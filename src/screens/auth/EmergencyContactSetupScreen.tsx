import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useUser } from '../../context/UserContext';
import { useAuth } from '../../context/AuthContext';

export const EmergencyContactSetupScreen = () => {
  const theme = useTheme();
  const { trustedContacts, addContact, removeContact } = useUser();
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleAdd = () => {
    if (name && phone.length >= 10) {
      addContact({ name, phone, priority: trustedContacts.length + 1 });
      setName('');
      setPhone('');
    }
  };

  const handleStartApp = () => {
    // Navigate to Home implicitly or update user state
  };

  return (
    <SafeAreaWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="h1" style={{ marginBottom: theme.spacing.sm }}>Trusted Circle</Text>
          <Text variant="body" color={theme.colors.textSecondary}>
            Add at least 3 emergency contacts. They will be notified if you trigger an SOS.
          </Text>
        </View>

        <View style={styles.addForm}>
          <Input 
            placeholder="Name" 
            value={name} 
            onChangeText={setName} 
          />
          <Input 
            placeholder="Phone Number" 
            keyboardType="phone-pad" 
            value={phone} 
            onChangeText={setPhone} 
          />
          <Button 
            title="Add Contact" 
            variant="secondary" 
            onPress={handleAdd} 
            disabled={!name || phone.length < 10}
          />
        </View>

        <FlatList
          data={trustedContacts}
          keyExtractor={item => item.id}
          style={styles.list}
          renderItem={({ item, index }) => (
            <View style={[styles.contactCard, { borderColor: theme.colors.border }]}>
              <Text variant="label" style={styles.priorityLabel}>{index + 1}</Text>
              <Avatar initials={item.name} size={40} />
              <View style={styles.contactInfo}>
                <Text variant="body" style={{ fontWeight: '600' }}>{item.name}</Text>
                <Text variant="caption" color={theme.colors.textSecondary}>{item.phone}</Text>
              </View>
              <TouchableOpacity onPress={() => removeContact(item.id)}>
                <Text variant="caption" color={theme.colors.danger}>Remove</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <View style={{ alignItems: 'center', padding: 24 }}>
              <Text variant="caption" color={theme.colors.textSecondary}>No contacts added yet</Text>
            </View>
          }
        />

        <View style={styles.footer}>
          <Button 
            title="Start Using SafeHer" 
            onPress={handleStartApp} 
            disabled={trustedContacts.length < 3}
          />
          {trustedContacts.length < 3 && (
            <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginTop: 8 }}>
              Please add {3 - trustedContacts.length} more contacts
            </Text>
          )}
        </View>
      </View>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    marginBottom: 24,
  },
  addForm: {
    marginBottom: 24,
  },
  list: {
    flex: 1,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
  },
  priorityLabel: {
    marginRight: 12,
    width: 20,
    textAlign: 'center',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  footer: {
    paddingTop: 16,
  },
});
