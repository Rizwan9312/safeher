import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Modal, TouchableOpacity, Alert } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Input } from '../../components/ui/Input';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useUser } from '../../context/UserContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { DrawerParamList } from '../../types/navigation';
import * as ImagePicker from 'expo-image-picker';

export const ProfileScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const { userProfile, trustedContacts, updateProfile } = useUser();
  const { logout } = useAuth();

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editName, setEditName] = useState(userProfile?.name || '');
  const [editBloodGroup, setEditBloodGroup] = useState(userProfile?.bloodGroup || '');
  const [editMedicalNotes, setEditMedicalNotes] = useState(userProfile?.medicalNotes || '');

  const handleUpdateProfile = async () => {
    await updateProfile({
      name: editName,
      bloodGroup: editBloodGroup,
      medicalNotes: editMedicalNotes,
    });
    setIsEditModalVisible(false);
  };

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera permission is required to take a photo.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const selectedUri = result.assets[0].uri;
      await updateProfile({ avatarUrl: selectedUri });
    }
  };

  const handlePickFromLibrary = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Media library permission is required to choose a photo.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const selectedUri = result.assets[0].uri;
      await updateProfile({ avatarUrl: selectedUri });
    }
  };

  const handleSelectPhoto = () => {
    Alert.alert(
      'Profile Photo',
      'Choose an option to update your profile photo',
      [
        {
          text: 'Take Photo',
          onPress: handleTakePhoto,
        },
        {
          text: 'Choose from Library',
          onPress: handlePickFromLibrary,
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 24, paddingBottom: 100 }}>
        <View style={styles.headerRow}>
          <Text variant="h1">Profile</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <Text style={{ fontSize: 24 }}>⚙️</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.profileHeader}>
          <TouchableOpacity onPress={handleSelectPhoto} activeOpacity={0.8} style={styles.avatarContainer}>
            <Avatar initials={userProfile?.name || ''} uri={userProfile?.avatarUrl} size={80} />
            <View style={[styles.cameraIconContainer, { backgroundColor: theme.colors.primary, borderColor: theme.colors.card }]}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
          </TouchableOpacity>
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text variant="h2">{userProfile?.name}</Text>
            <Text variant="body" color={theme.colors.textSecondary}>{userProfile?.phone}</Text>
            {userProfile?.premiumStatus === 'premium' && (
              <View style={[styles.badge, { backgroundColor: theme.colors.primary }]}>
                <Text variant="caption" color={theme.colors.card}>Premium</Text>
              </View>
            )}
          </View>
        </View>

        <Card style={{ marginBottom: 24 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>Medical Information</Text>
          <View style={styles.infoRow}>
            <Text variant="label" color={theme.colors.textSecondary}>Blood Group</Text>
            <Text variant="body">{userProfile?.bloodGroup || 'Not set'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text variant="label" color={theme.colors.textSecondary}>Medical Notes</Text>
            <Text variant="body">{userProfile?.medicalNotes || 'None'}</Text>
          </View>
        </Card>

        <Card style={{ marginBottom: 24 }}>
          <View style={styles.sectionHeader}>
            <Text variant="h3">Trusted Circle ({trustedContacts.length})</Text>
            <TouchableOpacity onPress={() => navigation.navigate('TrustedCircle')}>
              <Text variant="caption" color={theme.colors.primary}>View All</Text>
            </TouchableOpacity>
          </View>
          {trustedContacts.slice(0, 3).map(contact => (
            <View key={contact.id} style={styles.infoRow}>
              <Text variant="body">{contact.name}</Text>
              <Text variant="body" color={theme.colors.textSecondary}>{contact.phone}</Text>
            </View>
          ))}
          <Button 
            title="Manage Contacts" 
            variant="secondary" 
            onPress={() => navigation.navigate('TrustedCircle')} 
            style={{ marginTop: 16 }} 
          />
        </Card>

        <Button title="Edit Profile" variant="secondary" onPress={() => setIsEditModalVisible(true)} style={{ marginBottom: 16 }} />
        <Button 
          title="Logout" 
          variant="ghost" 
          onPress={logout}
          style={{ borderColor: theme.colors.danger }}
          textStyle={{ color: theme.colors.danger }}
        />

        <Modal
          visible={isEditModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsEditModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: theme.colors.card }]}>
              <Text variant="h2" style={{ marginBottom: 20 }}>Edit Profile</Text>

              <View style={{ alignItems: 'center', marginBottom: 20 }}>
                <TouchableOpacity onPress={handleSelectPhoto} activeOpacity={0.8} style={styles.avatarContainer}>
                  <Avatar initials={userProfile?.name || ''} uri={userProfile?.avatarUrl} size={100} />
                  <View style={[styles.cameraIconContainer, { backgroundColor: theme.colors.primary, borderColor: theme.colors.card }]}>
                    <Text style={styles.cameraIcon}>📷</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSelectPhoto} style={{ marginTop: 8 }}>
                  <Text variant="caption" color={theme.colors.primary}>Change Profile Photo</Text>
                </TouchableOpacity>
              </View>
              
              <Input
                label="Full Name"
                value={editName}
                onChangeText={setEditName}
                placeholder="Enter your name"
                style={{ marginBottom: 16 }}
              />
              
              <Input
                label="Blood Group"
                value={editBloodGroup}
                onChangeText={setEditBloodGroup}
                placeholder="e.g. A+"
                style={{ marginBottom: 16 }}
              />
              
              <Input
                label="Medical Notes"
                value={editMedicalNotes}
                onChangeText={setEditMedicalNotes}
                placeholder="Any allergies or conditions"
                multiline
                numberOfLines={3}
                style={{ marginBottom: 24 }}
              />

              <View style={styles.modalButtons}>
                <Button 
                  title="Cancel" 
                  variant="ghost" 
                  onPress={() => setIsEditModalVisible(false)} 
                  style={{ flex: 1, marginRight: 12 }} 
                />
                <Button 
                  title="Save Changes" 
                  onPress={handleUpdateProfile} 
                  style={{ flex: 2 }} 
                />
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    position: 'relative',
  },
  cameraIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  cameraIcon: {
    fontSize: 11,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.1)',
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
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});
