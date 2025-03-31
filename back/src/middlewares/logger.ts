/* eslint-disable prettier/prettier */
import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        console.log(`Ejecutando método ${req.method} en la ruta ${req.url}`);
        next();
    }
}

export function LoggerGlobal (req: Request, res: Response, next: NextFunction) {
        console.log(`Ejecutando método ${req.method} en la ruta ${req.url}`);
        next();
}
// Compare this snippet from back/src/app.module.ts:
