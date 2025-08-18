import { Injectable } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult, HealthCheckError } from '@nestjs/terminus';

@Injectable()
export class DatabaseHealthIndicator extends HealthIndicator {
  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    try {
      // Implement your database health check logic here
      // Example: await this.databaseConnection.query('SELECT 1');
      const isHealthy = true; // Replace with actual health check
      
      const result = this.getStatus(key, isHealthy, {
        message: 'Database is healthy',
      });

      if (isHealthy) {
        return result;
      }
      
      throw new HealthCheckError('Database health check failed', result);
    } catch (error) {
      throw new HealthCheckError('Database health check failed', {
        [key]: {
          status: 'down',
          message: error.message,
        },
      });
    }
  }
}