import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { initialsFrom } from "@/data/mock/accounts";
import { type MockAccount } from "@/data/mock/types";

/** Local stand-in. Replace with the account service when it exists. */
export const SESSION_KEY = "railmates.session";

type AuthStatus = "loading" | "signed-out" | "signed-in";

type AuthContextValue = {
  status: AuthStatus;
  account: MockAccount | null;
  signIn: (account: MockAccount) => void;
  createAccount: (input: { displayName: string; email: string }) => MockAccount | null;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [account, setAccount] = useState<MockAccount | null>(null);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(SESSION_KEY)
      .then((value) => {
        if (cancelled) {
          return;
        }
        const stored = parseAccount(value);
        setAccount(stored);
        setStatus(stored ? "signed-in" : "signed-out");
      })
      .catch(() => {
        if (!cancelled) {
          setAccount(null);
          setStatus("signed-out");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback((next: MockAccount) => {
    setAccount(next);
    setStatus("signed-in");
    AsyncStorage.setItem(SESSION_KEY, JSON.stringify(next)).catch(() => {
      // The session still applies until the app restarts.
    });
  }, []);

  const createAccount = useCallback(
    (input: { displayName: string; email: string }) => {
      const displayName = input.displayName.trim();
      const email = input.email.trim();
      if (displayName.length === 0 || email.length === 0) {
        return null;
      }
      const next: MockAccount = {
        userId: `user-${email.toLowerCase()}`,
        email,
        displayName,
        initials: initialsFrom(displayName),
      };
      signIn(next);
      return next;
    },
    [signIn],
  );

  const signOut = useCallback(() => {
    setAccount(null);
    setStatus("signed-out");
    AsyncStorage.removeItem(SESSION_KEY).catch(() => {
      // The in-memory session is already cleared.
    });
  }, []);

  const value = useMemo(
    () => ({ status, account, signIn, createAccount, signOut }),
    [status, account, signIn, createAccount, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return value;
}

function parseAccount(value: string | null): MockAccount | null {
  if (!value) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(value);
    if (!isAccount(parsed)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function isAccount(value: unknown): value is MockAccount {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.userId === "string" &&
    typeof record.email === "string" &&
    typeof record.displayName === "string" &&
    typeof record.initials === "string"
  );
}
