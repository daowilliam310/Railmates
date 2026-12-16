import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render } from "@testing-library/react-native";
import { Text } from "react-native";

import { jamieLee } from "@/data/mock/accounts";
import { AuthProvider, SESSION_KEY, useAuth } from "@/features/auth/AuthProvider";

function AuthProbe() {
  const { status, account, signIn, createAccount, signOut } = useAuth();
  return (
    <>
      <Text>{status}</Text>
      <Text>{account?.displayName ?? "none"}</Text>
      <Text onPress={() => signIn(jamieLee)}>Sign in</Text>
      <Text onPress={() => createAccount({ displayName: "Ava Chen", email: "ava@railmates.app" })}>
        Create
      </Text>
      <Text onPress={() => createAccount({ displayName: " ", email: "" })}>Create empty</Text>
      <Text onPress={signOut}>Sign out</Text>
    </>
  );
}

describe("AuthProvider", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test("signs in, stores the session, and signs out", async () => {
    const { getByText, findByText } = await render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>,
    );

    expect(await findByText("signed-out")).toBeTruthy();
    await fireEvent.press(getByText("Sign in"));
    expect(await findByText("Jamie Lee")).toBeTruthy();
    expect(await AsyncStorage.getItem(SESSION_KEY)).toContain("user-jamie");

    await fireEvent.press(getByText("Sign out"));
    expect(await findByText("none")).toBeTruthy();
    expect(await AsyncStorage.getItem(SESSION_KEY)).toBeNull();
  });

  test("creates a local account and ignores an empty form", async () => {
    const { getByText, findByText } = await render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>,
    );

    expect(await findByText("signed-out")).toBeTruthy();
    await fireEvent.press(getByText("Create empty"));
    expect(getByText("none")).toBeTruthy();

    await fireEvent.press(getByText("Create"));
    expect(await findByText("Ava Chen")).toBeTruthy();
  });

  test("restores a stored session", async () => {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(jamieLee));
    const { findByText } = await render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>,
    );
    expect(await findByText("Jamie Lee")).toBeTruthy();
  });
});
