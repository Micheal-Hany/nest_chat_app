export interface RetryOptions {
  attempts?: number;
  delay?: number;
  backoff?: 'linear' | 'exponential';
  maxDelay?: number;
  shouldRetry?: (error: any) => boolean;
}

export async function retryAsync<T>(
  operation: () => Promise<T>,
  attempts: number = 3,
  delay: number = 1000,
  options: Omit<RetryOptions, 'attempts' | 'delay'> = {},
): Promise<T> {
  let lastError: any;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      // Check if we should retry this error
      if (options.shouldRetry && !options.shouldRetry(error)) {
        throw error;
      }

      // If this was the last attempt, throw the error
      if (attempt === attempts) {
        throw error;
      }

      // Calculate delay for next attempt
      let nextDelay = delay;
      if (options.backoff === 'exponential') {
        nextDelay = delay * Math.pow(2, attempt - 1);
      } else if (options.backoff === 'linear') {
        nextDelay = delay * attempt;
      }

      // Apply max delay limit if specified
      if (options.maxDelay) {
        nextDelay = Math.min(nextDelay, options.maxDelay);
      }

      // Wait before next attempt
      await new Promise(resolve => setTimeout(resolve, nextDelay));
    }
  }

  throw lastError;
}

export function retrySyncWithCallback<T>(
  operation: () => T,
  onError: (error: any, attempt: number) => void,
  attempts: number = 3,
  delay: number = 1000,
): T {
  let lastError: any;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return operation();
    } catch (error) {
      lastError = error;
      onError(error, attempt);

      if (attempt === attempts) {
        throw error;
      }

      // Synchronous delay (not recommended for production)
      const start = Date.now();
      while (Date.now() - start < delay) {
        // Busy waiting
      }
    }
  }

  throw lastError;
}

export class RetryableError extends Error {
  constructor(message: string, public readonly shouldRetry: boolean = true) {
    super(message);
    this.name = 'RetryableError';
  }
}

// Common retry strategies
export const retryStrategies = {
  networkError: (error: any) => {
    return error.code === 'ECONNRESET' || 
           error.code === 'ETIMEDOUT' || 
           error.code === 'ENOTFOUND' ||
           (error.response && error.response.status >= 500);
  },
  
  serverError: (error: any) => {
    return error.response && error.response.status >= 500;
  },
  
  rateLimitError: (error: any) => {
    return error.response && error.response.status === 429;
  }
};