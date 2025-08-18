// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class ConfigService {
//   private readonly envConfig: { [key: string]: string | undefined } = process.env;

//   get(key: string): string;
//   get(key: string, defaultValue: string): string;
//   get(key: string, defaultValue?: string): string {
//     const value = this.envConfig[key];
//     if (value !== undefined) {
//       return value;
//     }
//     if (defaultValue !== undefined) {
//       return defaultValue;
//     }
//     throw new Error(`Configuration key ${key} is not set and no default value provided`);
//   }

//   getNumber(key: string, defaultValue?: number): number {
//     const valueStr = defaultValue !== undefined ? this.get(key, defaultValue.toString()) : this.get(key);
//     const parsed = parseInt(valueStr, 10);
//     if (isNaN(parsed)) {
//       throw new Error(`Configuration value for ${key} is not a valid number`);
//     }
//     return parsed;
//   }

//   getBoolean(key: string, defaultValue?: boolean): boolean {
//     const valueStr = defaultValue !== undefined ? this.get(key, defaultValue.toString()) : this.get(key);
//     return valueStr.toLowerCase() === 'true';
//   }

//   getArray(key: string, separator: string = ',', defaultValue?: string[]): string[] {
//     const value = this.get(key);
//     if (value === undefined) return defaultValue || [];
    
//     return value.split(separator).map(item => item.trim()).filter(item => item.length > 0);
//   }

//   isDevelopment(): boolean {
//     return this.get('NODE_ENV', 'development') === 'development';
//   }

//   isProduction(): boolean {
//     return this.get('NODE_ENV') === 'production';
//   }

//   isTest(): boolean {
//     return this.get('NODE_ENV') === 'test';
//   }

//   // Common configuration getters
//   getPort(): number {
//     return this.getNumber('PORT', 3000);
//   }

//   getDatabaseUrl(): string {
//     return this.get('DATABASE_URL', 'postgresql://postgres:postgres@dev-db:5432/chat_app');
//                                  //  postgres://postgres:postgres@localhost:5434/nest?schema=public   
//   }

//   getRedisUrl(): string {
//     return this.get('REDIS_URL', 'redis://localhost:6379');
//   }

//   getJwtSecret(): string {
//     const secret = this.get('JWT_SECRET');
//     if (!secret && this.isProduction()) {
//       throw new Error('JWT_SECRET must be defined in production');
//     }
//     return secret || 'default-secret-key';
//   }

//   getJwtExpiresIn(): string {
//     return this.get('JWT_EXPIRES_IN', '1d');
//   }

//   getCorsOrigins(): string[] {
//     return this.getArray('CORS_ORIGINS', ',', ['http://localhost:3000']);
//   }

//   getLogLevel(): string {
//     return this.get('LOG_LEVEL', this.isDevelopment() ? 'debug' : 'info');
//   }

//   validate(): void {
//     const requiredInProduction = [
//       'JWT_SECRET',
//       'DATABASE_URL',
//     ];

//     if (this.isProduction()) {
//       for (const key of requiredInProduction) {
//         if (!this.get(key)) {
//           throw new Error(`Required environment variable ${key} is missing`);
//         }
//       }
//     }
//   }
// }
import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
  private readonly envConfig: { [key: string]: string | undefined } = process.env;

  get(key: string, defaultValue?: string): string {
    const value = this.envConfig[key];
    if (value !== undefined) {
      return value;
    }
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(`Configuration key ${key} is not set and no default value provided`);
  }

  getNumber(key: string, defaultValue?: number): number {
    const valueStr = defaultValue !== undefined ? this.get(key, defaultValue.toString()) : this.get(key);
    const parsed = parseInt(valueStr, 10);
    if (isNaN(parsed)) {
      throw new Error(`Configuration value for ${key} is not a valid number`);
    }
    return parsed;
  }

  getBoolean(key: string, defaultValue?: boolean): boolean {
    const valueStr = defaultValue !== undefined ? this.get(key, defaultValue.toString()) : this.get(key);
    return valueStr.toLowerCase() === 'true';
  }

  getArray(key: string, separator = ',', defaultValue?: string[]): string[] {
    const value = this.envConfig[key];
    if (value === undefined) return defaultValue || [];
    return value.split(separator).map(item => item.trim()).filter(item => item.length > 0);
  }

  isDevelopment(): boolean {
    return this.get('NODE_ENV', 'development') === 'development';
  }

  isProduction(): boolean {
    return this.get('NODE_ENV') === 'production';
  }

  isTest(): boolean {
    return this.get('NODE_ENV') === 'test';
  }

  getPort(): number {
    return this.getNumber('PORT', 3000);
  }

  getDatabaseUrl(): string {
    return this.get(
      'DATABASE_URL',
      'postgresql://postgres:postgres@localhost:5434/chat_app', // default for local dev
    );
  }

  getRedisUrl(): string {
    return this.get('REDIS_URL', 'redis://localhost:6379');
  }

  getJwtSecret(): string {
    const secret = this.get('JWT_SECRET');
    if (!secret && this.isProduction()) {
      throw new Error('JWT_SECRET must be defined in production');
    }
    return secret || 'default-secret-key';
  }

  getJwtExpiresIn(): string {
    return this.get('JWT_EXPIRES_IN', '1d');
  }

  getCorsOrigins(): string[] {
    return this.getArray('CORS_ORIGINS', ',', ['http://localhost:3000']);
  }

  getLogLevel(): string {
    return this.get('LOG_LEVEL', this.isDevelopment() ? 'debug' : 'info');
  }

  validate(): void {
    const requiredInProduction = ['JWT_SECRET', 'DATABASE_URL'];
    if (this.isProduction()) {
      for (const key of requiredInProduction) {
        if (!this.get(key)) {
          throw new Error(`Required environment variable ${key} is missing`);
        }
      }
    }
  }
}
