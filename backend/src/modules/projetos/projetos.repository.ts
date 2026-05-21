import { TapStatus, Prisma } from '@prisma/client'
import { prisma } from '../../shared/database/prisma'

const projectWithArea = {
  criadoPor:    { select: { id: true, nome: true } },
  projectAreas: {
    where:   { area: 'PROJETOS' as const },
    include: { responsavel: { select: { id: true, nome: true } } },
  },
} satisfies Prisma.ProjectInclude

export class ProjetosRepository {
  findNovos() {
    return prisma.project.findMany({
      where:   { status: 'PLANEJAMENTO' },
      include: projectWithArea,
      orderBy: { createdAt: 'desc' },
    })
  }

  findLista() {
    return prisma.project.findMany({
      where:   { status: 'EM_PROJETOS' },
      include: projectWithArea,
      orderBy: { updatedAt: 'desc' },
    })
  }

  findById(id: string) {
    return prisma.project.findUnique({
      where:   { id },
      include: { projectAreas: true },
    })
  }

  assumir(projectId: string, responsavelId: string) {
    return prisma.$transaction(async (tx) => {
      const area = await tx.projectArea.create({
        data: {
          area: 'PROJETOS',
          projectId,
          responsavelId,
          dataAceite: new Date(),
        },
      })

      await tx.project.update({
        where: { id: projectId },
        data:  { status: 'EM_PROJETOS' },
      })

      return area
    })
  }

  updateResponsavel(projectId: string, responsavelId: string) {
    return prisma.projectArea.update({
      where: { projectId_area: { projectId, area: 'PROJETOS' } },
      data:  { responsavelId },
      include: { responsavel: { select: { id: true, nome: true } } },
    })
  }

  updateTap(projectId: string, tapStatus: TapStatus) {
    return prisma.projectArea.update({
      where: { projectId_area: { projectId, area: 'PROJETOS' } },
      data:  { tapStatus },
    })
  }
}
