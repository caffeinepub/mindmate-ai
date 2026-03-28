// Augment the auto-generated backendInterface with authorization methods
// These are added by the authorization mixin at compile time
declare module "../backend" {
  interface backendInterface {
    _initializeAccessControlWithSecret(secret: string): Promise<void>;
    getCallerUserRole(): Promise<{ admin: null } | { user: null }>;
    isCallerAdmin(): Promise<boolean>;
  }
}
