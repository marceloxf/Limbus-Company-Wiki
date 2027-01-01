import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
  terms?: string;
};

export default function RegisterScreen({ navigation }: Props) {
  const { colors, typography, spacing, radius, t } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState<string | null>(null);

  async function handleRegister() {
    setError(null);
    const nextErrors: Errors = {};

    if (!name.trim()) {
      nextErrors.name = t('err_name_required');
    }

    if (!email.trim()) {
      nextErrors.email = t('err_email_required');
    } else if (!isValidEmail(email)) {
      nextErrors.email = t('err_email_invalid');
    }

    if (!password) {
      nextErrors.password = t('err_password_required');
    } else if (password.length < 6) {
      nextErrors.password = t('err_password_short');
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = t('err_confirm_required');
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = t('err_confirm_mismatch');
    }

    if (!acceptedTerms) {
      nextErrors.terms = t('err_terms_required');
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
      setError(getErrorMessage(err, t));
    }
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor: colors.background,
          padding: spacing.xl,
          gap: spacing.sm,
        },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <Text
        style={[
          typography.screenTitle,
          { color: colors.textPrimary, marginBottom: spacing.lg },
        ]}
      >
        {t('register_title')}
      </Text>

      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        {t('register_name')}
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
        // Heh, muito mais aura 😊👌😎😎
        placeholder="Dante"
        placeholderTextColor={colors.textMuted}
      />
      {errors.name && (
        <Text
          style={[
            typography.caption,
            { color: colors.danger, marginTop: spacing.xs },
          ]}
        >
          {errors.name}
        </Text>
      )}

      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        {t('login_email')}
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
        placeholder={t('login_email_placeholder')}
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
        {t('login_password')}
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
            { color: colors.textPrimary, paddingVertical: spacing.md },
          ]}
          value={password}
          onChangeText={setPassword}
          placeholder={t('err_password_short')}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={!showPassword}
        />
        <Pressable onPress={() => setShowPassword((prev) => !prev)}>
          <Ionicons
            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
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

      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        {t('register_confirm_password')}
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
            { color: colors.textPrimary, paddingVertical: spacing.md },
          ]}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder={t('register_confirm_password')}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={!showConfirmPassword}
        />
        <Pressable onPress={() => setShowConfirmPassword((prev) => !prev)}>
          <Ionicons
            name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color={colors.textMuted}
          />
        </Pressable>
      </View>
      {errors.confirmPassword && (
        <Text
          style={[
            typography.caption,
            { color: colors.danger, marginTop: spacing.xs },
          ]}
        >
          {errors.confirmPassword}
        </Text>
      )}

      <Pressable
        onPress={() => setAcceptedTerms((prev) => !prev)}
        style={[styles.termsRow, { marginTop: spacing.md, gap: spacing.sm }]}
      >
        <Ionicons
          name={acceptedTerms ? 'checkbox' : 'square-outline'}
          size={22}
          color={acceptedTerms ? colors.primary : colors.textMuted}
        />
        <Text
          style={[
            typography.caption,
            styles.flexText,
            { color: colors.textSecondary },
          ]}
        >
          {t('register_terms')}
        </Text>
      </Pressable>
      {errors.terms && (
        <Text
          style={[
            typography.caption,
            { color: colors.danger, marginTop: spacing.xs },
          ]}
        >
          {errors.terms}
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

      <PrimaryButton
        label={t('register_submit')}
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
          {t('register_has_account')}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  passwordInput: {
    flex: 1,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexText: {
    flex: 1,
  },
});
