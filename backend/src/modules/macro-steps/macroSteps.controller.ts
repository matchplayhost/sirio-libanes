import { Request, Response } from 'express'
import { ok, created } from '../../shared/utils/response'
import { MacroStepsService } from './macroSteps.service'

export class MacroStepsController {
  private service = new MacroStepsService()

  async getByProject(req: Request, res: Response) {
    const { projectId, projectAreaId } = req.query
    const data = await this.service.getByProject(projectId as string, projectAreaId as string)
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
}
