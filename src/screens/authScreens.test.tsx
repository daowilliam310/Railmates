import { act, fireEvent, render } from "@testing-library/react-native";

import { CreateAccountScreen } from "@/screens/CreateAccountScreen";
import { ProfileScreen } from "@/screens/ProfileScreen";
import { SignInScreen } from "@/screens/SignInScreen";
import { ThemeProvider } from "@/theme/useTheme";

function replaceText(input: { props: { onChangeText?: (text: string) => void } }, value: string) {
  input.props.onChangeText?.(value);
}

describe("auth screens", () => {
  test("continues and opens create account", async () => {
    const onContinue = jest.fn();
    const onCreateAccount = jest.fn();
    const { getByText } = await render(
      <ThemeProvider>
        <SignInScreen onContinue={onContinue} onCreateAccount={onCreateAccount} />
      </ThemeProvider>,
    );

    await fireEvent.press(getByText("Continue"));
    await fireEvent.press(getByText("Create account"));
    expect(onContinue).toHaveBeenCalledTimes(1);
    expect(onCreateAccount).toHaveBeenCalledTimes(1);
  });

  test("requires a name and email before creating an account", async () => {
    const onSubmit = jest.fn();
    const { getByLabelText, getByRole, getByText } = await render(
      <ThemeProvider>
        <CreateAccountScreen onSubmit={onSubmit} />
      </ThemeProvider>,
    );

    await fireEvent.press(getByText("Continue"));
    expect(onSubmit).not.toHaveBeenCalled();

    await act(() => {
      replaceText(getByLabelText("Name"), "Ava Chen");
      replaceText(getByLabelText("Email"), "ava@railmates.app");
    });
    await fireEvent.press(getByRole("button", { name: "Continue" }));
    expect(onSubmit).toHaveBeenCalledWith({
      displayName: "Ava Chen",
      email: "ava@railmates.app",
    });
  });

  test("signs out from profile", async () => {
    const onSignOut = jest.fn();
    const { getByText } = await render(
      <ThemeProvider>
        <ProfileScreen name="Jamie Lee" onSignOut={onSignOut} />
      </ThemeProvider>,
    );

    expect(getByText("Jamie Lee")).toBeTruthy();
    await fireEvent.press(getByText("Sign out"));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
