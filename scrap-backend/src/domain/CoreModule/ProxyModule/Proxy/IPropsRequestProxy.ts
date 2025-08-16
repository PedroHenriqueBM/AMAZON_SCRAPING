import type { NextFunction, Request, Response } from "express";

export interface IPropsRequestProxy {
    req: Request,
    res: Response,
    next: NextFunction,
    function: Function,
    services: Object[]
}