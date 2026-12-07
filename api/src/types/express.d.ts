import type { JwtPayload } from '../core/auth/strategy/jwt-payload.ts';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};
