// Firebase auth helpers with mock fallback
// When Firebase is configured, replace the mock implementations below

const USE_MOCK = process.env.REACT_APP_USE_MOCK !== "false";

export const signInWithEmail = async (email, password) => {
  if (USE_MOCK) {
    // Mock: just return a fake token
    return { token: `mock_token_${email}`, email };
  }
  // TODO: Replace with real Firebase sign-in when configured
  // import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
  // const auth = getAuth();
  // const cred = await signInWithEmailAndPassword(auth, email, password);
  // return { token: await cred.user.getIdToken(), email };
  throw new Error("Firebase not configured");
};

export const signOut = async () => {
  if (USE_MOCK) return;
  // TODO: import { getAuth, signOut } from "firebase/auth";
};

export const getCurrentToken = async () => {
  if (USE_MOCK) {
    const stored = localStorage.getItem("fittrack_user");
    if (stored) {
      const user = JSON.parse(stored);
      return `mock_token_${user.id}`;
    }
    return null;
  }
  // TODO: Firebase getIdToken()
  return null;
};
