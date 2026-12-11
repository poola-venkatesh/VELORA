import { AuthCredentials, AuthUser, SignupPayload } from '@/types';
import { readStorage, removeStorage, STORAGE_KEYS, writeStorage } from './storageService';

/**
 * Stored account metadata in local demonstration mode.
 * Plaintext passwords are NEVER persisted anywhere in storage.
 */
interface DemoAccountRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  salt: string;
  passwordDigest: string;
  createdAt: string;
}

export interface AuthProviderInterface {
  readonly isDemoMode: boolean;
  getCurrentSession(): AuthUser | null;
  signIn(credentials: AuthCredentials): Promise<AuthUser>;
  signUp(payload: SignupPayload): Promise<AuthUser>;
  signOut(): Promise<void>;
  requestPasswordReset(email: string): Promise<{ message: string }>;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateSalt(): string {
  const arr = new Uint8Array(16);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i += 1) {
      arr[i] = Math.floor(Math.random() * 256);
    }
  }
  return bytesToHex(arr);
}

async function hashWithSalt(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return bytesToHex(new Uint8Array(buffer));
  }
  // Fallback non-plaintext one-way digest if subtle crypto is unavailable in non-secure context
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ code, 0x01000193);
    h2 = Math.imul(h2 ^ (code << 3), 0x85ebca6b);
  }
  return `fb-${(h1 >>> 0).toString(16)}-${(h2 >>> 0).toString(16)}`;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function toAuthUser(record: DemoAccountRecord): AuthUser {
  return {
    id: record.id,
    fullName: record.fullName,
    email: record.email,
    phone: record.phone,
    createdAt: record.createdAt,
    authMode: 'local-demo',
  };
}

function persistSession(user: AuthUser, rememberMe = true): void {
  if (rememberMe) {
    writeStorage(STORAGE_KEYS.SESSION, user);
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch {
      // Ignore
    }
  } else {
    removeStorage(STORAGE_KEYS.SESSION);
    try {
      window.sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
    } catch {
      // Ignore
    }
  }
}

class LocalDemoAuthProvider implements AuthProviderInterface {
  public readonly isDemoMode = true;

  getCurrentSession(): AuthUser | null {
    const persistent = readStorage<AuthUser | null>(STORAGE_KEYS.SESSION, null);
    if (persistent) return persistent;
    try {
      const rawSession = window.sessionStorage.getItem(STORAGE_KEYS.SESSION);
      return rawSession ? (JSON.parse(rawSession) as AuthUser) : null;
    } catch {
      return null;
    }
  }

  async signUp(payload: SignupPayload): Promise<AuthUser> {
    const email = normalizeEmail(payload.email);
    const accounts = readStorage<DemoAccountRecord[]>(STORAGE_KEYS.ACCOUNTS, []);
    const exists = accounts.some((acc) => acc.email === email);

    if (exists) {
      throw new Error('An account with this email address already exists in local demo storage.');
    }

    const salt = generateSalt();
    const passwordDigest = await hashWithSalt(payload.password, salt);

    const record: DemoAccountRecord = {
      id: `usr_${Date.now().toString(36)}`,
      fullName: payload.fullName.trim(),
      email,
      phone: payload.phone.trim(),
      salt,
      passwordDigest,
      createdAt: new Date().toISOString(),
    };

    writeStorage(STORAGE_KEYS.ACCOUNTS, [...accounts, record]);
    const user = toAuthUser(record);
    persistSession(user, true);
    return user;
  }

  async signIn({ email, password, rememberMe = true }: AuthCredentials): Promise<AuthUser> {
    const normalized = normalizeEmail(email);
    const accounts = readStorage<DemoAccountRecord[]>(STORAGE_KEYS.ACCOUNTS, []);
    const found = accounts.find((acc) => acc.email === normalized);

    if (!found) {
      throw new Error('No local demo account matches that email. Please create an account first or use Demo Guest Sign-In.');
    }

    const candidateDigest = await hashWithSalt(password, found.salt);
    if (candidateDigest !== found.passwordDigest) {
      throw new Error('Incorrect password. Please verify your credentials and try again.');
    }

    const user = toAuthUser(found);
    persistSession(user, rememberMe);
    return user;
  }

  async signInAsDemoPreview(): Promise<AuthUser> {
    const demoUser: AuthUser = {
      id: 'usr_demo_preview',
      fullName: 'Aarav Mehta',
      email: 'aarav.mehta@velora-demo.example',
      phone: '+91 98200 11234',
      createdAt: new Date().toISOString(),
      authMode: 'local-demo',
    };
    persistSession(demoUser, true);
    return demoUser;
  }

  async signOut(): Promise<void> {
    removeStorage(STORAGE_KEYS.SESSION);
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch {
      // Ignore
    }
  }

  async requestPasswordReset(email: string): Promise<{ message: string }> {
    const normalized = normalizeEmail(email);
    const accounts = readStorage<DemoAccountRecord[]>(STORAGE_KEYS.ACCOUNTS, []);
    const hasAccount = accounts.some((acc) => acc.email === normalized);

    if (!hasAccount) {
      return {
        message:
          'Local demonstration mode: no backend mailer is configured. If you previously created an account on this browser, you can register a new profile on the Sign Up page.',
      };
    }

    return {
      message: `Local demonstration mode: password reset emails are simulated for ${normalized}. In production, a signed reset link would be dispatched by your auth backend.`,
    };
  }
}

export const authService = new LocalDemoAuthProvider();
