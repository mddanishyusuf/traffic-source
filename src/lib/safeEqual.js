import { createHash, timingSafeEqual } from 'crypto';

// Constant-time string compare. Hashing first gives equal-length buffers.
export function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const sha = (v) => createHash('sha256').update(v).digest();
  return timingSafeEqual(sha(a), sha(b));
}
