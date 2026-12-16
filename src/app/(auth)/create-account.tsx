import { useAuth } from "@/features/auth/AuthProvider";
import { CreateAccountScreen } from "@/screens/CreateAccountScreen";

export default function CreateAccountRoute() {
  const { createAccount } = useAuth();

  return <CreateAccountScreen onSubmit={(input) => createAccount(input)} />;
}
