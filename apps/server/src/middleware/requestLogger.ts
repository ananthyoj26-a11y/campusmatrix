import { Request, Response, NextFunction } from 'express';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  const { method, path, query, body } = req;

  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    const status = statusCode >= 400 ? '❌' : statusCode >= 300 ? '⚠️' : '✅';

    console.log(
      `${status} [${new Date().toISOString()}] ${method} ${path} - ${statusCode} (${duration}ms)`
    );

    if (process.env.NODE_ENV === 'development') {
      if (Object.keys(query).length > 0) {
        console.log(`   Query: ${JSON.stringify(query)}`);
      }
      if (body && Object.keys(body).length > 0) {
        // Don't log sensitive data
        const sanitizedBody = { ...body };
        delete (sanitizedBody as any).password;
        delete (sanitizedBody as any).token;
        console.log(`   Body: ${JSON.stringify(sanitizedBody)}`);
      }
    }
  });

  next();
};
