/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// Autenticación local básica (sin backend).
// Este contexto reemplaza la dependencia a Supabase para permitir
// un acceso básico al dashboard en modo offline/mock.

interface User {
  id: string;
  email: string;
}

interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: string;
  phone?: string;
  avatar_url?: string;
  is_active: boolean;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string, role: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // Carga inicial desde localStorage (si existe)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('sice_auth');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUser(parsed.user ?? null);
        setProfile(parsed.profile ?? null);
      }
    } catch {
      // ignore parse errors
    } finally {
      setLoading(false);
    }
  }, []);

  const persist = (userData: User | null, profileData: Profile | null) => {
    try {
      if (userData && profileData) {
        localStorage.setItem('sice_auth', JSON.stringify({ user: userData, profile: profileData }));
      } else {
        localStorage.removeItem('sice_auth');
      }
    } catch {
      // ignore
    }
  };

  // signIn/local: acepta credenciales no vacías y crea un user/profile básico.
  const signIn = async (email: string, password: string) => {
    if (!email || !password) {
      throw new Error('Email y contraseña son requeridos');
    }

    // Acceso básico: aceptamos las credenciales y creamos un usuario local.
    const userObj: User = { id: email, email };
    const profileObj: Profile = {
      id: email,
      email,
      full_name: email.split('@')[0],
      role: email === 'admin@local' ? 'admin' : 'user',
      is_active: true,
    };

    setUser(userObj);
    setProfile(profileObj);
    persist(userObj, profileObj);
  };

  const signUp = async (email: string, password: string, fullName: string, role: string) => {
    if (!email || !password || !fullName) {
      throw new Error('Email, contraseña y nombre completo son requeridos');
    }

    const userObj: User = { id: email, email };
    const profileObj: Profile = {
      id: email,
      email,
      full_name: fullName,
      role: role || 'user',
      is_active: true,
    };

    setUser(userObj);
    setProfile(profileObj);
    persist(userObj, profileObj);
  };

  const signOut = async () => {
    setUser(null);
    setProfile(null);
    persist(null, null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
