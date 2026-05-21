import { MacroStepStatus } from '@prisma/client'
import { AppError } from '../../shared/middleware/errorHandler'
import { MacroStepsRepository } from './macroSteps.repository'

export class MacroStepsService {
  private repository = new MacroStepsRepository()

  getByProject(projectId: string, projectAreaId?: string) {
    if (!projectId) throw new AppError('projectId é obrigatório.')

    // projectAreaId=null → etapas globais do Planejamento
    // projectAreaId=id   → etapas da área específica
    // sem parâmetro      → todas as etapas do projeto
    const areaFilter = projectAreaId === 'null' ? null : projectAreaId

    return this.repository.findByProject(projectId, areaFilter)
  }

  create(body: {
    projectId: string; projectAreaId?: string; responsavelId?: string
    nome: string; ordem: number; duracaoDias: number
    dataInicio: string; dataFim: string
  }) {
    if (!body.projectId) throw new AppError('projectId é obrigatório.')
    if (!body.nome)      throw new AppError('Nome da etapa é obrigatório.')

    return this.repository.create({
      ...body,
      dataInicio: new Date(body.dataInicio),
      dataFim:    new Date(body.dataFim),
    })
  }

  update(id: string, body: { percentual?: number; status?: string; responsavelId?: string }) {
    if (body.status && !Object.values(MacroStepStatus).includes(body.status as MacroStepStatus)) {
      throw new AppError(`Status inválido. Use: ${Object.values(MacroStepStatus).join(', ')}`)
    }

    return this.repository.update(id, {
      ...(body.percentual !== undefined && { percentual: body.percentual }),
      ...(body.status                  && { status: body.status as MacroStepStatus }),
      ...(body.responsavelId           && { responsavelId: body.responsavelId }),
    })
  }
}
