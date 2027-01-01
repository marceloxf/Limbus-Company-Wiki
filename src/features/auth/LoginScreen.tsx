import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../../navigation/types";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../firebase";
import { getErrorMessage } from "./errors";
import { signInWithGoogle } from "./google";
import { isValidEmail } from "../../common/utils/validation";
import { useTheme } from "../../context/ThemeContext";
import { PrimaryButton } from "../../common/components/PrimaryButton";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;
type Errors = {
  email?: string;
  password?: string;
};

export default function LoginScreen({ navigation }: Props) {
  const { colors, typography, spacing, radius, t } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function handleForgotPassword() {
    setError(null);
    setResetMessage(null);

    if (!email.trim()) {
      setError(t("login_reset_email_required"));
      return;
    }
    if (!isValidEmail(email)) {
      setError(t("err_email_invalid"));
      return;
    }

    // Ele diz que o email foi enviado mesmo que o email não tiver logado no sistema
    // Depois precisamos de ver se deixamos assim ou se mandamos um erro por nao ter
    // Email logado no sistema 👌👌😊😊 
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setResetMessage(t("login_reset_sent"));
    } catch (err) {
      setError(getErrorMessage(err, t));
    }
  }

  async function handleGoogleLogin() {
    setError(null);
    try {
      await signInWithGoogle();
      if (auth.currentUser) {
        navigation.reset({ index: 0, routes: [{ name: "MainTabs" }] });
      }
    } catch (err) {
      setError(getErrorMessage(err, t));
    }
  }

  async function handleLogin() {
    setError(null);
    const nextErrors: Errors = {};

    if (!email.trim()) {
      nextErrors.email = t("err_email_required");
    } else if (!isValidEmail(email)) {
      nextErrors.email = t("err_email_invalid");
    }

    if (!password.trim()) {
      nextErrors.password = t("err_password_required");
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigation.reset({ index: 0, routes: [{ name: "MainTabs" }] });
    } catch (err) {
      setError(getErrorMessage(err, t));
    }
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
        {t("login_title")}
      </Text>

      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        {t("login_email")}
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
        placeholder={t("login_email_placeholder")}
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
        {t("login_password")}
      </Text>
      <View
        style={[
          styles.passwordRow,
          {
            backgroundColor: colors.surfaceElevated,
            borderColor: colors.border,
            borderRadius: radius.md,
            paddingHorizontal: spacing.md,
            gap: spacing.sm,
          },
        ]}
      >
        <TextInput
          style={[
            typography.body,
            styles.passwordInput,
            {
              color: colors.textPrimary,
              paddingVertical: spacing.md,
            },
          ]}
          value={password}
          onChangeText={setPassword}
          placeholder={t("login_password_placeholder")}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={!showPassword}
        />
        <Pressable onPress={() =>
          setShowPassword((prev) => !prev)}>
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={20}
            color={colors.textMuted}
          />
        </Pressable>
      </View>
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

      {error && (
        <Text
          style={[
            typography.caption,
            { color: colors.danger, marginTop: spacing.sm },
          ]}
        >
          {error}
        </Text>
      )}
      {resetMessage && (
        <Text
          style={[
            typography.caption,
            { color: colors.success, marginTop: spacing.sm },
          ]}
        >
          {resetMessage}
        </Text>
      )}
      <Pressable
        onPress={handleForgotPassword}
        style={{ alignSelf: "flex-end", marginTop: spacing.xs }}
      >
        <Text style={[typography.caption, { color: colors.primary }]}>
          {t("login_forgot_password")}
        </Text>
      </Pressable>
      <PrimaryButton
        label={t("login_submit")}
        onPress={handleLogin}
        style={{ marginTop: spacing.xl }}
      />

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleGoogleLogin}
        style={[
          styles.googleButton,
          {
            backgroundColor: colors.surfaceElevated,
            borderColor: colors.border,
            borderRadius: radius.md,
            paddingHorizontal: spacing.lg,
            paddingVertical: spacing.md,
            marginTop: spacing.md,
            gap: spacing.sm,
          },
        ]}
      >
        <Ionicons name="logo-google" size={20} color={colors.textPrimary} />
        <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
          {t("login_google")}
        </Text>
      </TouchableOpacity>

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
          {t("login_create_account")}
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
  googleButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
  },
  passwordInput: {
    flex: 1,
  },
});
