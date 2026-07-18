"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as fbSignOut,
  updatePassword,
  updateProfile,
} from "firebase/auth";
import { firebaseEnabled, getFirebaseAuth, googleProvider } from "@/lib/firebase";

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
  provider: "password" | "google" | "local";
  role: "student" | "editor" | "teacher" | "admin";
}

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  firebaseMode: boolean;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  changePassword: (newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/* ------------------------- local mode (no Firebase) ------------------------ */

interface LocalUserRecord {
  uid: string;
  name: string;
  email: string;
  passwordHash: string;
  role: AppUser["role"];
}

const LOCAL_USERS_KEY = "hanyu-local-users";
const LOCAL_SESSION_KEY = "hanyu-local-session";

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`hanyu::${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function readLocalUsers(): LocalUserRecord[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function writeLocalUsers(users: LocalUserRecord[]) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function toAppUser(r: LocalUserRecord): AppUser {
  return {
    uid: r.uid,
    email: r.email,
    displayName: r.name,
    emailVerified: true,
    provider: "local",
    role: r.role,
  };
}

/** Demo accounts available in local mode for evaluation. */
function ensureDemoUsers() {
  const users = readLocalUsers();
  if (!users.some((u) => u.email === "demo@hanyu.academy")) {
    hashPassword("hanyu-demo").then((h) => {
      const fresh = readLocalUsers();
      if (fresh.some((u) => u.email === "demo@hanyu.academy")) return;
      writeLocalUsers([
        ...fresh,
        { uid: "demo-student", name: "Estudiante Demo", email: "demo@hanyu.academy", passwordHash: h, role: "student" },
        { uid: "demo-admin", name: "Admin Demo", email: "admin@hanyu.academy", passwordHash: h, role: "admin" },
      ]);
    });
  }
}

/* --------------------------------- provider -------------------------------- */

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (firebaseEnabled) {
      const auth = getFirebaseAuth()!;
      return onAuthStateChanged(auth, (fbUser) => {
        setUser(
          fbUser
            ? {
                uid: fbUser.uid,
                email: fbUser.email ?? "",
                displayName: fbUser.displayName ?? "Estudiante",
                emailVerified: fbUser.emailVerified,
                provider: fbUser.providerData[0]?.providerId === "google.com" ? "google" : "password",
                role: "student",
              }
            : null
        );
        setLoading(false);
      });
    }
    ensureDemoUsers();
    try {
      const uid = localStorage.getItem(LOCAL_SESSION_KEY);
      const record = uid ? readLocalUsers().find((u) => u.uid === uid) : null;
      setUser(record ? toAppUser(record) : null);
    } finally {
      setLoading(false);
    }
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    if (firebaseEnabled) {
      const auth = getFirebaseAuth()!;
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      await sendEmailVerification(cred.user);
      setUser({
        uid: cred.user.uid,
        email,
        displayName: name,
        emailVerified: false,
        provider: "password",
        role: "student",
      });
      return;
    }
    const users = readLocalUsers();
    if (users.some((u) => u.email === email)) {
      throw new Error("Ya existe una cuenta con este correo.");
    }
    const record: LocalUserRecord = {
      uid: `local-${Date.now()}`,
      name,
      email,
      passwordHash: await hashPassword(password),
      role: "student",
    };
    writeLocalUsers([...users, record]);
    localStorage.setItem(LOCAL_SESSION_KEY, record.uid);
    setUser(toAppUser(record));
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (firebaseEnabled) {
      await signInWithEmailAndPassword(getFirebaseAuth()!, email, password);
      return;
    }
    const record = readLocalUsers().find((u) => u.email === email);
    if (!record || record.passwordHash !== (await hashPassword(password))) {
      throw new Error("Correo o contraseña incorrectos.");
    }
    localStorage.setItem(LOCAL_SESSION_KEY, record.uid);
    setUser(toAppUser(record));
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (firebaseEnabled) {
      await signInWithPopup(getFirebaseAuth()!, googleProvider);
      return;
    }
    throw new Error(
      "El inicio de sesión con Google requiere configurar Firebase. Usa la cuenta demo: demo@hanyu.academy / hanyu-demo."
    );
  }, []);

  const signOut = useCallback(async () => {
    if (firebaseEnabled) {
      await fbSignOut(getFirebaseAuth()!);
      return;
    }
    localStorage.removeItem(LOCAL_SESSION_KEY);
    setUser(null);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    if (firebaseEnabled) {
      await sendPasswordResetEmail(getFirebaseAuth()!, email);
      return;
    }
    const record = readLocalUsers().find((u) => u.email === email);
    if (!record) throw new Error("No existe ninguna cuenta con ese correo.");
    // Local mode cannot send email: reset to a known temporary password.
    const temp = "hanyu-nueva";
    record.passwordHash = await hashPassword(temp);
    writeLocalUsers(readLocalUsers().map((u) => (u.uid === record.uid ? record : u)));
    throw new Error(
      `Modo local: tu contraseña temporal es "${temp}". Cámbiala después desde Ajustes.`
    );
  }, []);

  const resendVerification = useCallback(async () => {
    if (firebaseEnabled) {
      const current = getFirebaseAuth()!.currentUser;
      if (current) await sendEmailVerification(current);
    }
  }, []);

  const changePassword = useCallback(
    async (newPassword: string) => {
      if (firebaseEnabled) {
        const current = getFirebaseAuth()!.currentUser;
        if (!current) throw new Error("Debes iniciar sesión de nuevo.");
        await updatePassword(current, newPassword);
        return;
      }
      if (!user) throw new Error("No has iniciado sesión.");
      const hash = await hashPassword(newPassword);
      writeLocalUsers(
        readLocalUsers().map((u) => (u.uid === user.uid ? { ...u, passwordHash: hash } : u))
      );
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      loading,
      firebaseMode: firebaseEnabled,
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
      resetPassword,
      resendVerification,
      changePassword,
    }),
    [user, loading, signUp, signIn, signInWithGoogle, signOut, resetPassword, resendVerification, changePassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
