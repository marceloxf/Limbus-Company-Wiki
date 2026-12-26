import { FirebaseError } from "firebase/app";
export const getErrorMessage = (error: unknown): string => {
    if (!(error instanceof FirebaseError)) return "An unexpected error occurred.";
    switch (error.code) {
        case "auth/invalid-email":
            return "The email is invalid.";
        case "auth/invalid-credential":
            return "Incorrect email or password.";
        case "auth/email-already-in-use":
            return "This email is already in use.";
        case "auth/weak-password":
            return "Password should be at least 6 characters.";
        case "auth/missing-password":
            return "Please enter a password.";
        case "auth/network-request-failed":
            return "Network error. Please check your connection and try again.";
        default:
            return `Error: ${error.code}`;
    }
};
