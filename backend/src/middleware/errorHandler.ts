import { NextFunction, Request, Response } from "express";
import { httpMessages } from "../constants/messages";

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  console.error(error);
  res.status(500).json({ message: httpMessages.serverError });
}
