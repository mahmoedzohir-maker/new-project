// This file previously contained the Lovable integration. It has been removed.
// Kept a safe stub to avoid runtime import failures in code that still imports `lovable`.

export const lovable = {
  auth: {
    signInWithOAuth: async () => ({ error: new Error('Lovable integration removed. Replace with your own OAuth flow.') }),
  },
};
