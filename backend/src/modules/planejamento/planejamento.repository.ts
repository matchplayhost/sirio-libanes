import { Complexidade, SlaType, Prisma } from '@prisma/client'
import { prisma } from '../../shared/database/prisma'
import { ProjectFilters } from '../../shared/types'

const projectInclude = {
  criadoPor: { select: { id: true, nome: true, role: true } },
  projectAreas: {
    include: {
      responsavel: { select: { id: true, nome: true } },
    },
  },
} satisfies Prisma.ProjectInclude

export class PlanejamentoRepository {
  findAll(filters: ProjectFilters = {}) {
    const { status, unidade, complexidade, search } = filters

    const where: Prisma.ProjectWhereInput = {
      ...(status      && { status:      { equals: status      as any } }),
      ...(unidade     && { unidade:     { contains: unidade,   mode: 'insensitive' } }),
      ...(complexidade && { complexidade: { equals: complexidade as any } }),
      ...(search      && {
        OR: [
          { nome:   { contains: search, mode: 'insensitive' } },
          { numero: { contains: search, mode: 'insensitive' } },
          { unidade:{ contains: search, mode: 'insensitive' } },
        ],
      }),
    }

    return prisma.project.findMany({
      where,
      include: projectInclude,
      orderBy: { dataInicio: 'desc' },
    })
  }

  findById(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: {
        ...projectInclude,
        macroSteps: {
          where:   { projectAreaId: null },
          orderBy: { ordem: 'asc' },
          include: { responsavel: { select: { id: true, nome: true } } },
        },
      },
    })
  }

  async create(data: {
    nome: string; unidade: string; centroCusto: string; capexClass: string
    glpi?: string; complexidade: Complexidade; slaType: SlaType
    dataFimPrevista?: Date; criadoPorId: string
  }) {
    return prisma.$transaction(async (tx) => {
      const year  = new Date().getFullYear()
      const count = await tx.project.count({ where: { numero: { startsWith: `PRJ-${year}-` } } })
      const numero = `PRJ-${year}-${String(count + 1).padStart(3, '0')}`

      return tx.project.create({ data: { ...data, numero } })
    })
  }

  update(id: string, data: Prisma.ProjectUpdateInput) {
    return prisma.project.update({ where: { id }, data })
  }

  softDelete(id: string) {
    return prisma.project.update({ where: { id }, data: { status: 'CANCELADO' } })
  }
}
