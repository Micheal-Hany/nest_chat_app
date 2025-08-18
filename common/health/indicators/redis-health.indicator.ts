import { Injectable } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult, HealthCheckError } from '@nestjs/terminus';

@Injectable()
export class RedisHealthIndicator extends HealthIndicator {
  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    try {
      // Implement your Redis health check logic here
      // Example: await this.redisClient.ping();
      const isHealthy = true; // Replace with actual health check
      
      const result = this.getStatus(key, isHealthy, {
        message: 'Redis is healthy',
      });

      if (isHealthy) {
        return result;
      }
      
      throw new HealthCheckError('Redis health check failed', result);
    } catch (error) {
      throw new HealthCheckError('Redis health check failed', {
        [key]: {
          status: 'down',
          message: error.message,
        },
      });
    }
  }
}