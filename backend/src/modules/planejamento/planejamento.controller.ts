import { Request, Response } from 'express'
import { ok, created, noContent } from '../../shared/utils/response'
import { PlanejamentoService } from './planejamento.service'

export class PlanejamentoController {
  private service = new PlanejamentoService()

  async listAll(req: Request, res: Response) {
    const { status, unidade, complexidade, search } = req.query
    const data = await this.service.listAll({
      status:      status      as string,
      unidade:     unidade     as string,
      complexidade: complexidade as string,
      search:      search      as string,
    })
    ok(res, data)
  }

  async listControle(req: Request, res: Response) {
    const { unidade, complexidade, status, search } = req.query
    const data = await this.service.listControle({
      unidade:      unidade      as string,
      complexidade: complexidade as string,
      status:       status       as string,
      search:       search       as string,
    })
    ok(res, data)
  }

  async getById(req: Request, res: Response) {
    const data = await this.service.getById(req.params.id)
    ok(res, data)
  }

  async create(req: Request, res: Response) {
    const data = await this.service.create(req.body)
    created(res, data)
  }

  async update(req: Request, res: Response) {
    const data = await this.service.update(req.params.id, req.body)
    ok(res, data)
  }

  async cancel(req: Request, res: Response) {
    await this.service.cancel(req.params.id)
    noContent(res)
  }
}
