import { FirebaseError } from 'firebase/app';
import type { TranslationKey } from '../../i18n';

export const getErrorMessage = (
  error: unknown,
  t: (key: TranslationKey) => string
): string => {
  if (!(error instanceof FirebaseError)) return t('err_auth_unexpected');

  switch (error.code) {
    case 'auth/invalid-email':
      return t('err_auth_invalid_email');
    case 'auth/invalid-credential':
      return t('err_auth_invalid_credential');
    case 'auth/email-already-in-use':
      return t('err_auth_email_in_use');
    case 'auth/weak-password':
      return t('err_auth_weak_password');
    case 'auth/missing-password':
      return t('err_auth_missing_password');
    case 'auth/network-request-failed':
      return t('err_auth_network');
    default:
      return `${t('err_auth_unexpected')} (${error.code})`;
  }
};
