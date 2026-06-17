// Local admin authentication function
// In production, this would be a server-side function.

export async function verifyAdminCredentials(request: { data: { username: string; password: string } }) {
  const { username, password } = request.data;

  // Local admin credentials (for development only)
  const ADMIN_USERNAME = 'admin';
  const ADMIN_PASSWORD = 'admin@farza';

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    return { ok: true, data: { authenticated: true } };
  }

  return { ok: false, error: 'Invalid credentials' };
}
