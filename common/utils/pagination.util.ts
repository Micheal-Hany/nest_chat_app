export interface PaginationOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export class PaginationUtil {
  static readonly DEFAULT_PAGE = 1;
  static readonly DEFAULT_LIMIT = 10;
  static readonly MAX_LIMIT = 100;

  /**
   * Normalize pagination options with defaults and validation
   */
  static normalizePaginationOptions(options: PaginationOptions): Required<PaginationOptions> {
    const page = Math.max(1, options.page || this.DEFAULT_PAGE);
    const limit = Math.min(
      this.MAX_LIMIT,
      Math.max(1, options.limit || this.DEFAULT_LIMIT)
    );

    return {
      page,
      limit,
      sortBy: options.sortBy || 'id',
      sortOrder: options.sortOrder || 'DESC',
    };
  }

  /**
   * Calculate offset for database queries
   */
  static getOffset(page: number, limit: number): number {
    return (page - 1) * limit;
  }

  /**
   * Create paginated result object
   */
  static createPaginatedResult<T>(
    data: T[],
    total: number,
    page: number,
    limit: number,
  ): PaginatedResult<T> {
    const totalPages = Math.ceil(total / limit);
    
    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  }

  /**
   * Generate SQL LIMIT and OFFSET clause
   */
  static getSqlLimitOffset(page: number, limit: number): { limit: number; offset: number } {
    return {
      limit,
      offset: this.getOffset(page, limit),
    };
  }

  /**
   * Generate pagination links for API responses
   */
  static generatePaginationLinks(
    baseUrl: string,
    page: number,
    limit: number,
    totalPages: number,
  ): {
    first?: string;
    previous?: string;
    next?: string;
    last?: string;
  } {
    const links: any = {};

    if (page > 1) {
      links.first = `${baseUrl}?page=1&limit=${limit}`;
      links.previous = `${baseUrl}?page=${page - 1}&limit=${limit}`;
    }

    if (page < totalPages) {
      links.next = `${baseUrl}?page=${page + 1}&limit=${limit}`;
      links.last = `${baseUrl}?page=${totalPages}&limit=${limit}`;
    }

    return links;
  }

  /**
   * Validate pagination parameters
   */
  static validatePaginationOptions(options: PaginationOptions): string[] {
    const errors: string[] = [];

    if (options.page && (options.page < 1 || !Number.isInteger(options.page))) {
      errors.push('Page must be a positive integer');
    }

    if (options.limit && (options.limit < 1 || options.limit > this.MAX_LIMIT || !Number.isInteger(options.limit))) {
      errors.push(`Limit must be between 1 and ${this.MAX_LIMIT}`);
    }

    if (options.sortOrder && !['ASC', 'DESC'].includes(options.sortOrder)) {
      errors.push('Sort order must be either ASC or DESC');
    }

    return errors;
  }
}