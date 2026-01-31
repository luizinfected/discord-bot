import {
  verifyKeyMiddleware,
} from 'discord-interactions';

export function verifyMiddleware(publicKey: string | undefined) {
  if (!publicKey) {
    throw new Error('PUBLIC_KEY not defined');
  }
  return verifyKeyMiddleware(publicKey);
}