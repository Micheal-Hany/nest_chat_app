import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerStorage } from '@nestjs/throttler';

export interface RateLimitConfig {
  limit: number;
  ttl: number; // time to live in seconds
}

export const RATE_LIMIT_KEY = 'rateLimit';

@Injectable()
export class RateLimitGuard extends ThrottlerGuard implements CanActivate {
  constructor(reflector: Reflector, storageService: ThrottlerStorage) {
    super({ throttlers: [] }, storageService, reflector);
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const rateLimitConfig = this.reflector.getAllAndOverride<RateLimitConfig>(
      RATE_LIMIT_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (rateLimitConfig) {
      // Override throttler options for this specific endpoint
      const throttlerOptions = {
        limit: rateLimitConfig.limit,
        ttl: rateLimitConfig.ttl * 1000, // Convert to milliseconds
      };
      
      return super.canActivate(context);
    }

    return super.canActivate(context);
  }
}