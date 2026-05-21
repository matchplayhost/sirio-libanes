import { Complexidade, SlaType } from '@prisma/client'
import { AppError } from '../../shared/middleware/errorHandler'
import { ProjectFilters } from '../../shared/types'
import { PlanejamentoRepository } from './planejamento.repository'

export class PlanejamentoService {
  private repository = new PlanejamentoRepository()

  listAll(filters: ProjectFilters) {
    return this.repository.findAll(filters)
  }

  listControle(filters: ProjectFilters) {
    return this.repository.findAll(filters)
  }

  async getById(id: string) {
    const project = await this.repository.findById(id)
    if (!project) throw new AppError('Projeto não encontrado.', 404)
    return project
  }

  async create(body: {
    nome: string; unidade: string; centroCusto: string; capexClass: string
    glpi?: string; complexidade: string; slaType: string
    dataFimPrevista?: string; criadoPorId: string
  }) {
    if (!body.nome?.trim())         throw new AppError('Nome do projeto é obrigatório.')
    if (!body.unidade?.trim())      throw new AppError('Unidade é obrigatória.')
    if (!body.centroCusto?.trim())  throw new AppError('Centro de custo é obrigatório.')
    if (!body.capexClass?.trim())   throw new AppError('Classificação CAPEX é obrigatória.')
    if (!body.complexidade)         throw new AppError('Complexidade é obrigatória.')
    if (!body.slaType)              throw new AppError('Tipo de SLA é obrigatório.')
    if (!body.criadoPorId)          throw new AppError('Usuário criador é obrigatório.')

    return this.repository.create({
      ...body,
      complexidade:    body.complexidade as Complexidade,
      slaType:         body.slaType      as SlaType,
      dataFimPrevista: body.dataFimPrevista ? new Date(body.dataFimPrevista) : undefined,
    })
  }

  async update(id: string, body: Record<string, unknown>) {
    await this.getById(id)

    const data: import('@prisma/client').Prisma.ProjectUpdateInput = {}
    if (body.nome)            data.nome            = body.nome            as string
    if (body.unidade)         data.unidade         = body.unidade         as string
    if (body.centroCusto)     data.centroCusto     = body.centroCusto     as string
    if (body.capexClass)      data.capexClass      = body.capexClass      as string
    if ('glpi' in body)       data.glpi            = body.glpi            as string | null
    if (body.complexidade)    data.complexidade    = body.complexidade    as Complexidade
    if (body.slaType)         data.slaType         = body.slaType         as SlaType
    if (body.dataFimPrevista) data.dataFimPrevista = new Date(body.dataFimPrevista as string)

    return this.repository.update(id, data)
  }

  async cancel(id: string) {
    const project = await this.getById(id)
    if (project.status === 'CONCLUIDO') throw new AppError('Projeto concluído não pode ser cancelado.')
    return this.repository.softDelete(id)
  }
}
