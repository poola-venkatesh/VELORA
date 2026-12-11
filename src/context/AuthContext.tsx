import React, { createContext, useCallback, useContext, useState } from 'react';
import { authService } from '@/services/authService';
import { AuthCredentials, AuthUser, SignupPayload } from '@/types';

interface AuthContextValue {
  user: AuthUser | null;
  isDemoMode: boolean;
  signIn: (credentials: AuthCredentials) => Promise<AuthUser>;
  signUp: (payload: SignupPayload) => Promise<AuthUser>;
  signInAsDemoPreview: () => Promise<AuthUser>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<{ message: string }>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => authService.getCurrentSession());

  const signIn = useCallback(async (credentials: AuthCredentials) => {
    const signedInUser = await authService.signIn(credentials);
    setUser(signedInUser);
    return signedInUser;
  }, []);

  const signUp = useCallback(async (payload: SignupPayload) => {
    const createdUser = await authService.signUp(payload);
    setUser(createdUser);
    return createdUser;
  }, []);

  const signInAsDemoPreview = useCallback(async () => {
    const demoUser = await authService.signInAsDemoPreview();
    setUser(demoUser);
    return demoUser;
  }, []);

  const signOut = useCallback(async () => {
    await authService.signOut();
    setUser(null);
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    return authService.requestPasswordReset(email);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isDemoMode: authService.isDemoMode,
        signIn,
        signUp,
        signInAsDemoPreview,
        signOut,
        requestPasswordReset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
