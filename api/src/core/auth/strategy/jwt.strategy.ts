import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Env } from '../../../config/config.js';
import { JwtPayload } from './jwt-payload.js';

// forme minimal de la request dans l'extracteur a besoin
interface RequestWithCookies {
  cookies?: Record<string, string | undefined>;
}

/**
 * Lit l'access token dans le cookie `access_token`.
 * Renvoie `null` (attendu par Passport) si la requête n'a pas de cookies ou pas ce cookie.
 */
export function extractAccessToken(request: RequestWithCookies): string | null {
  return request.cookies?.access_token ?? null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService<Env, true>) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([extractAccessToken]),
      ignoreExpiration: false,
      secretOrKey: config.get('JWT_SECRET', { infer: true }),
    });
  }

  async validate(payload: JwtPayload) {
    return {
      userId: payload.sub,
    };
  }
}
