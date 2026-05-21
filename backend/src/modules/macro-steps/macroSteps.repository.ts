import { MacroStepStatus, Prisma } from '@prisma/client'
import { prisma } from '../../shared/database/prisma'

export class MacroStepsRepository {
  findByProject(projectId: string, projectAreaId?: string | null) {
    const where: Prisma.MacroStepWhereInput = { projectId }

    if (projectAreaId === null) {
      where.projectAreaId = null
    } else if (projectAreaId) {
      where.projectAreaId = projectAreaId
    }

    return prisma.macroStep.findMany({
      where,
      include: { responsavel: { select: { id: true, nome: true } } },
      orderBy: { ordem: 'asc' },
    })
  }

  create(data: {
    projectId: string; projectAreaId?: string; responsavelId?: string
    nome: string; ordem: number; duracaoDias: number
    dataInicio: Date; dataFim: Date
  }) {
    return prisma.macroStep.create({ data })
  }

  update(id: string, data: { percentual?: number; status?: MacroStepStatus; responsavelId?: string }) {
    return prisma.macroStep.update({ where: { id }, data })
  }
}
