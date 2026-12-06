import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../../navigation/types";
import { isValidEmail } from "../../common/utils/validation";
import { useTheme } from "../../context/ThemeContext";
import { PrimaryButton } from "../../common/components/PrimaryButton";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;
type Errors = {
  email?: string;
  password?: string;
};

export default function LoginScreen({ navigation }: Props) {
  const { colors, typography, spacing, radius } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function handleLogin() {
    const nextErrors: Errors = {};

    if (!email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      nextErrors.email = "Email format is invalid";
    }

    if (!password.trim()) {
      nextErrors.password = "Password is required";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    console.log("Login:", { email, password });
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          padding: spacing.xl,
          gap: spacing.sm,
        },
      ]}
    >
      <Text
        style={[
          typography.screenTitle,
          { color: colors.textPrimary, marginBottom: spacing.lg },
        ]}
      >
        Login
      </Text>

      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        Email
      </Text>
      <TextInput
        style={[
          styles.input,
          typography.body,
          {
            backgroundColor: colors.surfaceElevated,
            color: colors.textPrimary,
            borderRadius: radius.md,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.md,
            borderColor: colors.border,
          },
        ]}
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        keyboardType="email-address"
        autoCorrect={false}
      />
      {errors.email && (
        <Text
          style={[
            typography.caption,
            { color: colors.danger, marginTop: spacing.xs },
          ]}
        >
          {errors.email}
        </Text>
      )}

      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        Password
      </Text>
      <TextInput
        style={[
          styles.input,
          typography.body,
          {
            backgroundColor: colors.surfaceElevated,
            color: colors.textPrimary,
            borderRadius: radius.md,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.md,
            borderColor: colors.border,
          },
        ]}
        value={password}
        onChangeText={setPassword}
        placeholder="Your password"
        placeholderTextColor={colors.textMuted}
        secureTextEntry
      />
      {errors.password && (
        <Text
          style={[
            typography.caption,
            { color: colors.danger, marginTop: spacing.xs },
          ]}
        >
          {errors.password}
        </Text>
      )}

      <PrimaryButton
        label="Sign in"
        onPress={handleLogin}
        style={{ marginTop: spacing.xl }}
      />

      <Pressable onPress={() => navigation.navigate("Register")}>
        <Text
          style={[
            typography.body,
            {
              color: colors.primary,
              textAlign: "center",
              marginTop: spacing.lg,
            },
          ]}
        >
          Create account
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
  },
});
