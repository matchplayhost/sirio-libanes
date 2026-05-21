import { Request, Response } from 'express'
import { ok } from '../../shared/utils/response'
import { ProjetosService } from './projetos.service'

export class ProjetosController {
  private service = new ProjetosService()

  async getNovos(_req: Request, res: Response) {
    const data = await this.service.getNovos()
    ok(res, data)
  }

  async getLista(_req: Request, res: Response) {
    const data = await this.service.getLista()
    ok(res, data)
  }

  async assumir(req: Request, res: Response) {
    const { responsavelId } = req.body
    const data = await this.service.assumir(req.params.id, responsavelId)
    ok(res, data)
  }

  async updateResponsavel(req: Request, res: Response) {
    const { responsavelId } = req.body
    const data = await this.service.updateResponsavel(req.params.id, responsavelId)
    ok(res, data)
  }

  async updateTap(req: Request, res: Response) {
    const { tapStatus } = req.body
    const data = await this.service.updateTap(req.params.id, tapStatus)
    ok(res, data)
  }
}
