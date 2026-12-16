import { useRouter } from "expo-router";

import { jamieLee } from "@/data/mock/accounts";
import { useAuth } from "@/features/auth/AuthProvider";
import { SignInScreen } from "@/screens/SignInScreen";

export default function SignInRoute() {
  const { signIn } = useAuth();
  const router = useRouter();

  return (
    <SignInScreen
      onSignIn={() => {
        // TODO: account service. The password is not stored. Apple and Google are not connected.
        signIn(jamieLee);
      }}
      onCreateAccount={() => router.push("/(auth)/create-account")}
    />
  );
}
