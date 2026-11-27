import type { AuthConfig } from "auth/AuthRoutes";

export const societyAuthConfig: AuthConfig = {
  appName: "SocietyOS",
  logo: "https://your-domain.com/logo.svg",

  branding: {
    title: "Welcome to SocietyOS",
    description:
      "Manage your residential community with a simpler, smarter experience.",
    primaryColor: "#239c47",
  },

  features: {
    login: true,
    signup: true,
    forgotPassword: true,
    emailVerification: true,
  },

  navigation: {
    loginSuccessUrl: "/",
    signupSuccessUrl: "/onboarding",
  },

  footer: {
    copyright: "© 2026 SocietyOS",
    termsUrl: "/terms",
    privacyUrl: "/privacy",
  },
};
