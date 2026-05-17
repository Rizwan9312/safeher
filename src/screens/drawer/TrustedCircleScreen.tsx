import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Modal } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useUser } from '../../context/UserContext';

export const TrustedCircleScreen = () => {
  const theme = useTheme();
  const { trustedContacts, addContact, removeContact } = useUser();
  
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const handleAddContact = async () => {
    if (newName && newPhone) {
      await addContact({ name: newName, phone: newPhone, priority: trustedContacts.length + 1 });
      setNewName('');
      setNewPhone('');
      setIsAddModalVisible(false);
    }
  };

  return (
    <SafeAreaWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="h1">Trusted Circle</Text>
          <Text variant="body" color={theme.colors.textSecondary}>
            These contacts will be notified in case of an SOS.
          </Text>
        </View>

        <FlatList
          data={trustedContacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card style={styles.contactCard}>
              <View style={styles.contactInfo}>
                <Text variant="h3">{item.name}</Text>
                <Text variant="body" color={theme.colors.textSecondary}>{item.phone}</Text>
              </View>
              <TouchableOpacity onPress={() => removeContact(item.id)}>
                <Text style={{ color: theme.colors.danger }}>Remove</Text>
              </TouchableOpacity>
            </Card>
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text variant="body" color={theme.colors.textSecondary}>No contacts added yet.</Text>
            </View>
          }
        />

        <Button 
          title="Add New Contact" 
          onPress={() => setIsAddModalVisible(true)} 
          style={styles.addButton}
        />

        <Modal
          visible={isAddModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsAddModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: theme.colors.card }]}>
              <Text variant="h2" style={{ marginBottom: 20 }}>Add Contact</Text>
              
              <Input
                label="Name"
                value={newName}
                onChangeText={setNewName}
                placeholder="Contact Name"
                style={{ marginBottom: 16 }}
              />
              
              <Input
                label="Phone Number"
                value={newPhone}
                onChangeText={setNewPhone}
                placeholder="+92 3XX XXXXXXX"
                keyboardType="phone-pad"
                style={{ marginBottom: 24 }}
              />

              <View style={styles.modalButtons}>
                <Button 
                  title="Cancel" 
                  variant="ghost" 
                  onPress={() => setIsAddModalVisible(false)} 
                  style={{ flex: 1, marginRight: 12 }} 
                />
                <Button 
                  title="Add" 
                  onPress={handleAddContact} 
                  style={{ flex: 2 }} 
                />
              </View>
            </View>
          </View>
        </Modal>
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
  listContent: {
    paddingBottom: 100,
  },
  contactCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  contactInfo: {
    flex: 1,
  },
  addButton: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    padding: 24,
    borderRadius: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});
