# Common Backend Utilities

This folder contains reusable components and utilities for backend projects using NestJS.

## Structure

```
common/
├─ auth/                    # Authentication and authorization
├─ guards/                  # Route guards for protection
├─ interceptors/            # Request/response interceptors
├─ filters/                 # Exception filters
├─ pipes/                   # Custom validation pipes
├─ decorators/              # Custom decorators
├─ services/                # Reusable services
├─ utils/                   # Utility functions and classes
├─ constants/               # Application constants
├─ dtos/                    # Data transfer objects
├─ validators/              # Custom validators
├─ logging/                 # Logging setup
├─ health/                  # Health check endpoints
├─ config/                  # Configuration management
└─ index.ts                 # Re-exports for easy importing
```

## Usage

### Basic Setup

1. Install required dependencies (already handled in package.json):
```bash
npm install @nestjs/common @nestjs/core @nestjs/jwt @nestjs/passport @nestjs/terminus @nestjs/throttler passport passport-jwt class-validator class-transformer winston axios rxjs reflect-metadata
```

2. Import what you need:
```typescript
import { AuthGuard, JwtStrategy, LoggingInterceptor } from './common';
```

### Authentication

```typescript
// In your auth module
import { JwtStrategy, AuthGuard } from './common';

@Module({
  providers: [JwtStrategy],
  exports: [JwtStrategy],
})
export class AuthModule {}

// In your controller
@UseGuards(AuthGuard)
@Get('profile')
getProfile(@CurrentUser() user: AuthenticatedUser) {
  return user;
}
```

### Error Handling

```typescript
import { NotFoundError, ValidationError } from './common';

// Throw custom errors
throw new NotFoundError('User', userId);
throw new ValidationError('Email is required');
```

### Logging

```typescript
import { LoggerProvider } from './common';

constructor(private logger: LoggerProvider) {}

this.logger.log('Operation completed', 'UserService');
this.logger.error('Something went wrong', error.stack, 'UserService');
```

### Utilities

```typescript
import { DateUtil, PaginationUtil, retryAsync } from './common';

// Date operations
const tomorrow = DateUtil.addDays(new Date(), 1);
const isToday = DateUtil.isToday(someDate);

// Pagination
const options = PaginationUtil.normalizePaginationOptions({ page: 1, limit: 10 });
const result = PaginationUtil.createPaginatedResult(data, total, page, limit);

// Retry operations
const result = await retryAsync(() => httpClient.get('/api/data'), 3, 1000);
```

## Configuration

Create a `.env` file with the required variables:

```env
NODE_ENV=development
PORT=3000
JWT_SECRET=your-secret-key
DATABASE_URL=postgresql://localhost:5432/myapp
REDIS_URL=redis://localhost:6379
LOG_LEVEL=debug
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
```

## Extending

To add project-specific implementations:

1. **Database Health Check**: Implement actual database ping in `DatabaseHealthIndicator`
2. **Mailer Service**: Create concrete implementations like `NodemailerService` or `SendGridService`
3. **Storage Service**: Implement `S3StorageService`, `GCSStorageService`, etc.
4. **Custom Validators**: Add database-specific validation in the validators

## Best Practices

1. Always use the centralized error classes for consistent error handling
2. Leverage the logging interceptor for automatic request/response logging
3. Use the pagination utility for consistent API responses
4. Implement proper health checks for your external dependencies
5. Use the retry utility for network operations
6. Always sanitize sensitive data in logs

## Security Considerations

1. JWT secrets should be strong and stored securely
2. Use IP whitelisting for sensitive endpoints
3. Implement rate limiting to prevent abuse
4. Always validate and sanitize input data
5. Log security events for monitoring

This common folder provides a solid foundation for building scalable and maintainable backend applications.