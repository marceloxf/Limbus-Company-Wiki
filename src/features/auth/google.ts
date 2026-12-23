/* Tentei fazer funcionar no iphone com expo-auth-session,
   mas a apple é pior que a gula na biblia */
import { TurboModuleRegistry } from "react-native";
import {
  GoogleAuthProvider,
  signInWithCredential,
  signOut,
} from "firebase/auth";
import { auth } from "../../firebase";

type GoogleSigninModule = typeof import("@react-native-google-signin/google-signin");

const WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? "";

function getGoogleSignin(): GoogleSigninModule["GoogleSignin"] | null {
  if (!TurboModuleRegistry.get("RNGoogleSignin")) {
    return null;
  }
  const mod = require("@react-native-google-signin/google-signin") as GoogleSigninModule;
  mod.GoogleSignin.configure({
    webClientId: WEB_CLIENT_ID,
  });
  return mod.GoogleSignin;
}

export const signInWithGoogle = async (): Promise<void> => {
  const GoogleSignin = getGoogleSignin();
  if (!GoogleSignin) {
    throw new Error(
      "Google Sign-In requires a development build (not supported in Expo Go)."
    );
  }
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();
  if (response.type === "cancelled") return;
  const idToken = response.data.idToken;
  if (!idToken) throw new Error("Could not get the Google idToken.");
  const credential = GoogleAuthProvider.credential(idToken);
  await signInWithCredential(auth, credential);
};

export const signOutUser = async (): Promise<void> => {
  const GoogleSignin = getGoogleSignin();
  if (GoogleSignin) {
    await GoogleSignin.signOut();
  }
  await signOut(auth);
};
