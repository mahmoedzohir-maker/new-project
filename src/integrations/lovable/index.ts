// Lovable integration removed — stub kept to avoid runtime import errors.
// If you previously used `lovable` features, replace calls with your own OAuth logic.

export const lovable = {
  auth: {
    signInWithOAuth: async () => ({ error: new Error('Lovable integration has been removed from this project') }),
  },
};
