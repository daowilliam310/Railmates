import { TextInput, type TextInputProps } from "react-native";

import { applyFont } from "@/components/applyFont";
import { HardShadow } from "@/components/HardShadow";
import { borderWidth, radius, spacing } from "@/theme/theme";
import { useTheme } from "@/theme/useTheme";

type InputProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  accessibilityLabel: string;
  keyboardType?: TextInputProps["keyboardType"];
  secureTextEntry?: boolean;
  placeholderColor?: string;
};

export function Input({
  value,
  onChangeText,
  placeholder,
  accessibilityLabel,
  keyboardType,
  secureTextEntry,
  placeholderColor,
}: InputProps) {
  const { theme } = useTheme();

  return (
    <HardShadow color={theme.border}>
      <TextInput
        accessibilityLabel={accessibilityLabel}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor ?? theme.text}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
        style={[
          applyFont(theme.font.body, theme.text),
          {
            height: 46,
            paddingHorizontal: spacing.space12,
            backgroundColor: theme.card,
            borderColor: theme.border,
            borderWidth,
            borderRadius: radius.card,
          },
        ]}
      />
    </HardShadow>
  );
}
