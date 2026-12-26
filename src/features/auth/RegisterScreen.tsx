import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../navigation/types';
import {
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../../firebase';
import { getErrorMessage } from './errors';
import { isValidEmail } from '../../common/utils/validation';
import { useTheme } from '../../context/ThemeContext';
import { PrimaryButton } from '../../common/components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;
type Errors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export default function RegisterScreen({ navigation }: Props) {
  const { colors, typography, spacing, radius } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState<string | null>(null);

  async function handleRegister() {
    setError(null);
    const nextErrors: Errors = {};

    if (!name.trim()) {
      nextErrors.name = 'Name is required';
    }

    if (!email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Email format is invalid';
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      await updateProfile(userCredential.user, {
        displayName: name.trim(),
      });
      await signOut(auth);
      navigation.navigate('Login');
    } catch (err) {
      setError(getErrorMessage(err));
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
        Create account
      </Text>

      <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.md }]}>
        Name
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
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        placeholderTextColor={colors.textMuted}
      />
      {errors.name && (
        <Text style={[typography.caption, { color: colors.danger, marginTop: spacing.xs }]}>
          {errors.name}
        </Text>
      )}

      <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.md }]}>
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
        <Text style={[typography.caption, { color: colors.danger, marginTop: spacing.xs }]}>
          {errors.email}
        </Text>
      )}

      <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.md }]}>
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
        placeholder="At least 6 characters"
        placeholderTextColor={colors.textMuted}
        secureTextEntry
      />
      {errors.password && (
        <Text style={[typography.caption, { color: colors.danger, marginTop: spacing.xs }]}>
          {errors.password}
        </Text>
      )}

      <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.md }]}>
        Confirm password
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
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Repeat your password"
        placeholderTextColor={colors.textMuted}
        secureTextEntry
      />
      {errors.confirmPassword && (
        <Text style={[typography.caption, { color: colors.danger, marginTop: spacing.xs }]}>
          {errors.confirmPassword}
        </Text>
      )}

      {error && (
        <Text style={[typography.caption, { color: colors.danger, marginTop: spacing.sm }]}>
          {error}
        </Text>
      )}

      <PrimaryButton
        label="Sign up"
        onPress={handleRegister}
        style={{ marginTop: spacing.xl }}
      />

      <Pressable onPress={() => navigation.navigate('Login')}>
        <Text
          style={[
            typography.body,
            { color: colors.primary, textAlign: 'center', marginTop: spacing.lg },
          ]}
        >
          Already have an account? Sign in
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
  },
});
