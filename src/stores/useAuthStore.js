import { create } from "zustand";
import { persist } from "zustand/middleware";
import { auth } from "../services/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInWithPopup,
  GoogleAuthProvider,
  updateProfile,
} from "firebase/auth";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      displayName: "",
      loading: false,
      error: null,

      setUserFromFirebase: async (firebaseUser) => {
        const token = await firebaseUser.getIdToken();
        set({
          user: firebaseUser,
          token,
          displayName: firebaseUser.displayName || "",
          error: null,
        });
      },

      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const { user } = await signInWithEmailAndPassword(auth, email, password);
          await get().setUserFromFirebase(user);
          set({ loading: false });
        } catch (e) {
          set({ error: e.message, loading: false });
        }
      },

      register: async (email, password, name) => {
        set({ loading: true, error: null });
        try {
          await createUserWithEmailAndPassword(auth, email, password);
          if (auth.currentUser && name) {
            await updateProfile(auth.currentUser, { displayName: name });
          }
          await get().setUserFromFirebase(auth.currentUser);
          set({ loading: false });
        } catch (e) {
          set({ error: e.message, loading: false });
        }
      },


      loginWithGoogle: async () => {
        set({ loading: true, error: null });
        try {
          const provider = new GoogleAuthProvider();
          const { user } = await signInWithPopup(auth, provider);
          await get().setUserFromFirebase(user);
          set({ loading: false });
        } catch (e) {
          set({ error: e.message, loading: false });
        }
      },

      logout: async () => {
        await signOut(auth);
        set({ user: null, token: null, displayName: "" });
      },

      checkAuth: async () => {
        auth.onAuthStateChanged(async (firebaseUser) => {
          if (firebaseUser) {
            await get().setUserFromFirebase(firebaseUser);
          } else {
            set({ user: null, token: null, displayName: "" });
          }
        });
      },
    }),
    { name: "auth-storage" }
  )
);
