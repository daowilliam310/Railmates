import { act, fireEvent, render } from "@testing-library/react-native";

import { CreateAccountScreen } from "@/screens/CreateAccountScreen";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { SignInScreen } from "@/screens/SignInScreen";
import { ThemeProvider } from "@/theme/useTheme";

function replaceText(input: { props: { onChangeText?: (text: string) => void } }, value: string) {
  input.props.onChangeText?.(value);
}

describe("auth screens", () => {
  test("signs in from email, Apple, or Google, and opens sign up", async () => {
    const onSignIn = jest.fn();
    const onCreateAccount = jest.fn();
    const { getByLabelText, getByText } = await render(
      <ThemeProvider>
        <SignInScreen onSignIn={onSignIn} onCreateAccount={onCreateAccount} />
      </ThemeProvider>,
    );

    expect(getByText("Welcome aboard")).toBeTruthy();
    expect(getByText("Railmates")).toBeTruthy();
    expect(getByLabelText("Password").props.secureTextEntry).toBe(true);

    await fireEvent.press(getByText("Sign in"));
    await fireEvent.press(getByText("Continue with Apple"));
    await fireEvent.press(getByText("Continue with Google"));
    await fireEvent.press(getByText("Sign up"));
    expect(onSignIn).toHaveBeenCalledTimes(3);
    expect(onCreateAccount).toHaveBeenCalledTimes(1);
  }, 20000);

  test("creates an account from an email and can return to sign in", async () => {
    const onCreateAccount = jest.fn();
    const onSocialSignIn = jest.fn();
    const onSignIn = jest.fn();
    const { getByLabelText, getByText } = await render(
      <ThemeProvider>
        <CreateAccountScreen
          onCreateAccount={onCreateAccount}
          onSocialSignIn={onSocialSignIn}
          onSignIn={onSignIn}
        />
      </ThemeProvider>,
    );

    expect(getByText("Create your account")).toBeTruthy();
    expect(getByLabelText("Password").props.secureTextEntry).toBe(true);

    await fireEvent.press(getByText("Create account"));
    expect(onCreateAccount).not.toHaveBeenCalled();

    await act(() => {
      replaceText(getByLabelText("Email"), "ava.chen@railmates.app");
    });
    await fireEvent.press(getByText("Create account"));
    await fireEvent.press(getByText("Continue with Apple"));
    await fireEvent.press(getByText("Continue with Google"));
    await fireEvent.press(getByText("Sign in"));
    expect(onCreateAccount).toHaveBeenCalledWith("ava.chen@railmates.app");
    expect(onSocialSignIn).toHaveBeenCalledTimes(2);
    expect(onSignIn).toHaveBeenCalledTimes(1);
  }, 20000);

  test("signs out from profile", async () => {
    const onSignOut = jest.fn();
    const { getByText } = await render(
      <ThemeProvider>
        <ProfileScreen
          name="Jamie Lee"
          initials="JL"
          handle="@jamie · BART rider"
          stats={[{ value: "23", label: "Stations" }]}
          badges={[]}
          agencyDetail="BART · San Francisco Bay Area"
          onRideSharing={() => undefined}
          onAgencyPress={() => undefined}
          onSignOut={onSignOut}
        />
      </ThemeProvider>,
    );

    expect(getByText("Jamie Lee")).toBeTruthy();
    await fireEvent.press(getByText("Sign out"));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
