import { createServerFn } from '@tanstack/react-start';
import { createHash, timingSafeEqual } from 'crypto';

function safeEqual(a: string, b: string): boolean {
  const ah = createHash('sha256').update(a).digest();
  const bh = createHash('sha256').update(b).digest();
  return ah.length === bh.length && timingSafeEqual(ah, bh);
}

export const verifyAdminCredentials = createServerFn({ method: 'POST' })
  .inputValidator((data: { username: string; password: string }) => {
    if (
      !data ||
      typeof data.username !== 'string' ||
      typeof data.password !== 'string' ||
      data.username.length === 0 ||
      data.username.length > 128 ||
      data.password.length === 0 ||
      data.password.length > 256
    ) {
      throw new Error('Invalid input');
    }
    return { username: data.username, password: data.password };
  })
  .handler(async ({ data }) => {
    const expectedUser = process.env.ADMIN_USERNAME;
    const expectedPass = process.env.ADMIN_PASSWORD;
    if (!expectedUser || !expectedPass) {
      // Fail closed — credentials not configured on the server.
      return { ok: false };
    }
    const ok = safeEqual(data.username, expectedUser) && safeEqual(data.password, expectedPass);
    return { ok };
  });
