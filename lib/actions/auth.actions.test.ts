import { describe, it, expect } from 'vitest';
import { hash, compare } from 'bcryptjs';

// Example unit test for password hashing

describe('Password hashing', () => {
  it('should hash and verify password', async () => {
    const password = 'secret';
    const hashed = await hash(password, 10);
    expect(await compare(password, hashed)).toBe(true);
  });
});
