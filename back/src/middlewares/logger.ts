/* eslint-disable prettier/prettier */
//import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";


export function LoggerGlobal (req: Request, res: Response, next: NextFunction) {
        const now = new Date();
        const nowS = now.toISOString();
        
        console.log(`Ejecutando método Funct ${nowS} para  ${req.method} en la ruta ${req.url} y ${req.path} `);
        next();
}
// Compare this snippet from back/src/app.module.ts:

// @Injectable()
// export class LoggerMiddleware implements NestMiddleware {
//     use(req: Request, res: Response, next: NextFunction) {
//         console.log(`Ejecutando método  ${req.method} en la ruta ${req.url}`);
//         next();
//     }
// }