import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserDocument, TrustedContactDocument } from '../types';
import { UserService } from '../services';
import { useAuth } from './AuthContext';

interface UserContextType {
  userProfile: UserDocument | null;
  trustedContacts: TrustedContactDocument[];
  updateProfile: (data: Partial<UserDocument>) => Promise<void>;
  addContact: (contact: Omit<TrustedContactDocument, 'id'>) => Promise<void>;
  removeContact: (id: string) => Promise<void>;
  reorderContacts: (ids: string[]) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [userProfile, setUserProfile] = useState<UserDocument | null>(null);
  const [trustedContacts, setTrustedContacts] = useState<TrustedContactDocument[]>([]);

  useEffect(() => {
    if (isAuthenticated && user) {
      setUserProfile(user);
      UserService.getTrustedContacts(user.uid).then(setTrustedContacts);
    } else {
      setUserProfile(null);
      setTrustedContacts([]);
    }
  }, [isAuthenticated, user]);

  const updateProfile = async (data: Partial<UserDocument>) => {
    if (!user) return;
    await UserService.updateProfile(user.uid, data);
    setUserProfile(prev => prev ? { ...prev, ...data } : null);
  };

  const addContact = async (contact: Omit<TrustedContactDocument, 'id'>) => {
    if (!user) return;
    const newContact = await UserService.addTrustedContact(user.uid, contact);
    setTrustedContacts(prev => [...prev, newContact]);
  };

  const removeContact = async (id: string) => {
    if (!user) return;
    await UserService.removeTrustedContact(user.uid, id);
    setTrustedContacts(prev => prev.filter(c => c.id !== id));
  };

  const reorderContacts = async (ids: string[]) => {
    if (!user) return;
    await UserService.reorderContacts(user.uid, ids);
    setTrustedContacts(prev => {
      const reordered = [...prev].sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
      return reordered;
    });
  };

  return (
    <UserContext.Provider value={{ userProfile, trustedContacts, updateProfile, addContact, removeContact, reorderContacts }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};
