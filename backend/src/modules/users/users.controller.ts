import { Request, Response } from 'express'
import { ok } from '../../shared/utils/response'
import { UsersService } from './users.service'

export class UsersController {
  private service = new UsersService()

  async listAll(_req: Request, res: Response) {
    const data = await this.service.listAll()
    ok(res, data)
  }

  async getById(req: Request, res: Response) {
    const data = await this.service.getById(req.params.id)
    ok(res, data)
  }
}
