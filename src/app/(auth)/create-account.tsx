import { useRouter } from "expo-router";

import { jamieLee } from "@/data/mock/accounts";
import { useAuth } from "@/features/auth/AuthProvider";
import { CreateAccountScreen } from "@/screens/CreateAccountScreen";

function displayNameFromEmail(email: string): string {
  const local = email.split("@")[0] ?? "";
  return local
    .replace(/[._+-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function CreateAccountRoute() {
  const { createAccount, signIn } = useAuth();
  const router = useRouter();

  return (
    <CreateAccountScreen
      onCreateAccount={(email) => {
        // TODO: account service. The password is not stored.
        createAccount({ displayName: displayNameFromEmail(email), email });
      }}
      onSocialSignIn={() => {
        // TODO: Apple and Google are not connected.
        signIn(jamieLee);
      }}
      onSignIn={() => router.replace("/(auth)/sign-in")}
    />
  );
}
