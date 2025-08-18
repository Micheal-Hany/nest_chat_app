import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const requestIdHeader = req.headers['x-request-id'];
    const requestId = Array.isArray(requestIdHeader) ? requestIdHeader[0] : (requestIdHeader || uuidv4());
    
    // Set request ID in request object
    req['requestId'] = requestId;
    
    // Set response header
    res.set('X-Request-ID', requestId);
    
    next();
  }
}

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
    }
  }
}