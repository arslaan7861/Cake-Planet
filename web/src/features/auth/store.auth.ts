import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface AuthModalState {
  isLoginModalOpen: boolean;
  isSignupModalOpen: boolean;
  isOtpModalOpen: boolean;
  otpEmail: string;
  returnUrl: string | null;
  
  openLoginModal: (returnUrl?: string) => void;
  closeLoginModal: () => void;
  
  openSignupModal: (returnUrl?: string) => void;
  closeSignupModal: () => void;
  
  setReturnUrl: (url: string | null) => void;
  
  openOtpModal: (email: string) => void;
  closeOtpModal: () => void;
  
  isForgotPasswordModalOpen: boolean;
  openForgotPasswordModal: () => void;
  closeForgotPasswordModal: () => void;
  
  isResetPasswordModalOpen: boolean;
  resetEmail: string;
  openResetPasswordModal: (email: string) => void;
  closeResetPasswordModal: () => void;
}

const getCurrentPath = (): string => {
  if (typeof window !== "undefined") {
    return window.location.pathname + window.location.search;
  }
  return "/";
};

export const useAuthModalStore = create<AuthModalState>()(
  immer((set) => ({
    isLoginModalOpen: false,
    isSignupModalOpen: false,
    isOtpModalOpen: false,
    otpEmail: "",
    returnUrl: null,

    openLoginModal: (returnUrl) => set((state) => {
      state.isLoginModalOpen = true;
      state.isSignupModalOpen = false;
      state.isOtpModalOpen = false;
      state.returnUrl = typeof returnUrl === "string" ? returnUrl : getCurrentPath();
    }),
    closeLoginModal: () => set((state) => {
      state.isLoginModalOpen = false;
    }),

    openSignupModal: (returnUrl) => set((state) => {
      state.isSignupModalOpen = true;
      state.isLoginModalOpen = false;
      state.isOtpModalOpen = false;
      state.returnUrl = typeof returnUrl === "string" ? returnUrl : getCurrentPath();
    }),
    closeSignupModal: () => set((state) => {
      state.isSignupModalOpen = false;
    }),

    setReturnUrl: (url) => set((state) => {
      state.returnUrl = url;
    }),

    openOtpModal: (email: string) => set((state) => {
      state.isOtpModalOpen = true;
      state.isLoginModalOpen = false;
      state.isSignupModalOpen = false;
      state.isForgotPasswordModalOpen = false;
      state.otpEmail = email;
    }),
    closeOtpModal: () => set((state) => {
      state.isOtpModalOpen = false;
      state.otpEmail = "";
    }),

    isForgotPasswordModalOpen: false,
    openForgotPasswordModal: () => set((state) => {
      state.isForgotPasswordModalOpen = true;
      state.isLoginModalOpen = false;
      state.isSignupModalOpen = false;
    }),
    closeForgotPasswordModal: () => set((state) => {
      state.isForgotPasswordModalOpen = false;
    }),

    isResetPasswordModalOpen: false,
    resetEmail: "",
    openResetPasswordModal: (email: string) => set((state) => {
      state.isResetPasswordModalOpen = true;
      state.isForgotPasswordModalOpen = false;
      state.resetEmail = email;
    }),
    closeResetPasswordModal: () => set((state) => {
      state.isResetPasswordModalOpen = false;
      state.resetEmail = "";
    }),
  }))
);
