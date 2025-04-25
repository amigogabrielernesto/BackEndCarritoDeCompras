import { NextFunction, Request, Response } from 'express';

export function LoggerGlobal(req: Request, res: Response, next: NextFunction) {
  const now = new Date();
  const nowS = now.toISOString();

  console.log(
    `Ejecutando método Funct ${nowS} para  ${req.method} en la ruta ${req.url} y ${req.path} `,
  );
  next();
}
