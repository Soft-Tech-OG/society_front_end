declare module "auth/AuthRoutes" {
  import type { ComponentType } from "react";

  export interface AuthConfig {
    appName: string;
    logo?: string;

    branding: {
      title: string;
      description: string;
      primaryColor: string;
    };
    api?: {
      baseUrl: string;
    };

    features?: {
      login?: boolean;
      signup?: boolean;
      forgotPassword?: boolean;
      emailVerification?: boolean;
    };

    navigation: {
      loginSuccessUrl: string;
      signupSuccessUrl?: string;
    };

    footer?: {
      copyright?: string;
      termsUrl?: string;
      privacyUrl?: string;
    };
  }

  const AuthRoutes: ComponentType<{ config: AuthConfig }>;

  export default AuthRoutes;
}
