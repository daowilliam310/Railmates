import { createContext, useContext, useState, type ReactNode } from "react";

type RideSharingSettings = {
  shareStatus: boolean;
  onBart: boolean;
  audienceOverrides: Record<string, boolean>;
};

type RideSharingContextValue = RideSharingSettings & {
  setShareStatus: (enabled: boolean) => void;
  setOnBart: (riding: boolean) => void;
  setAllowed: (userId: string, allowed: boolean) => void;
};

const RideSharingContext = createContext<RideSharingContextValue | null>(null);

/** Keeps mock ride settings shared across routes for the current signed-in session. */
export function RideSharingProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<RideSharingSettings>({
    shareStatus: true,
    onBart: false,
    audienceOverrides: {},
  });

  return (
    <RideSharingContext.Provider
      value={{
        ...settings,
        setShareStatus: (shareStatus) => {
          setSettings((current) => ({
            ...current,
            shareStatus,
            onBart: shareStatus ? current.onBart : false,
          }));
        },
        setOnBart: (onBart) => setSettings((current) => ({ ...current, onBart })),
        setAllowed: (userId, allowed) => {
          setSettings((current) => ({
            ...current,
            audienceOverrides: { ...current.audienceOverrides, [userId]: allowed },
          }));
        },
      }}
    >
      {children}
    </RideSharingContext.Provider>
  );
}

export function useRideSharing() {
  const value = useContext(RideSharingContext);
  if (!value) {
    throw new Error("useRideSharing must be used within a RideSharingProvider");
  }
  return value;
}
