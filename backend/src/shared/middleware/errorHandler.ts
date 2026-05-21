import { Request, Response, NextFunction } from 'express'

export class AppError {
  constructor(
    public message: string,
    public statusCode: number = 400,
  ) {}
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message })
    return
  }

  // Unique constraint violation (Prisma P2002)
  if ((err as any).code === 'P2002') {
    res.status(409).json({ error: 'Registro já existe com esses dados.' })
    return
  }

  console.error('[error]', err)
  res.status(500).json({ error: 'Erro interno do servidor.' })
}
