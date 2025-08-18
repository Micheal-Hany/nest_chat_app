import { SetMetadata, applyDecorators } from '@nestjs/common';
import { ApiHeader } from '@nestjs/swagger';

export const RESPONSE_TIME_KEY = 'responseTime';

export const ResponseTime = () => 
  applyDecorators(
    SetMetadata(RESPONSE_TIME_KEY, true),
    ApiHeader({
      name: 'X-Response-Time',
      description: 'Response time in milliseconds',
    }),
  );

export const RateLimit = (limit: number, ttl: number) =>
  SetMetadata('rateLimit', { limit, ttl });

export const IpWhitelist = () => SetMetadata('ipWhitelist', true);