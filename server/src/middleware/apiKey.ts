import type { Request, Response, NextFunction } from 'express';

export function requireApiKey(req: Request, res: Response, next: NextFunction) {
  const configured = process.env.INTERNAL_API_KEY;
  if (!configured) return next(); // disabled
  const key = req.headers['x-api-key'] as string | undefined;
  if (!key || key !== configured) return res.status(401).json({ error: 'Unauthorized' });
  return next();
}
