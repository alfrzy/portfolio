'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import data from '@/lib/data.json';
import type { PortfolioData } from '@/lib/types';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ProfileContextType {
  profileData: PortfolioData;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  contactFormState: ContactFormState;
  setContactFormState: (state: ContactFormState) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export default function ProfileProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [contactFormState, setContactFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  return (
    <ProfileContext.Provider
      value={{
        profileData: data as PortfolioData,
        theme,
        setTheme,
        contactFormState,
        setContactFormState,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
}
