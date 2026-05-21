import { TapStatus } from '@prisma/client'
import { AppError } from '../../shared/middleware/errorHandler'
import { ProjetosRepository } from './projetos.repository'

export class ProjetosService {
  private repository = new ProjetosRepository()

  getNovos() {
    return this.repository.findNovos()
  }

  getLista() {
    return this.repository.findLista()
  }

  async assumir(projectId: string, responsavelId: string) {
    if (!responsavelId) throw new AppError('Responsável é obrigatório para assumir o projeto.')

    const project = await this.repository.findById(projectId)
    if (!project) throw new AppError('Projeto não encontrado.', 404)
    if (project.status !== 'PLANEJAMENTO') {
      throw new AppError('Apenas projetos em Planejamento podem ser assumidos por Projetos.')
    }

    const jaAssumido = project.projectAreas.some((a) => a.area === 'PROJETOS')
    if (jaAssumido) throw new AppError('Projeto já foi assumido pela área de Projetos.', 409)

    return this.repository.assumir(projectId, responsavelId)
  }

  async updateResponsavel(projectId: string, responsavelId: string) {
    if (!responsavelId) throw new AppError('Responsável é obrigatório.')
    const project = await this.repository.findById(projectId)
    if (!project) throw new AppError('Projeto não encontrado.', 404)
    return this.repository.updateResponsavel(projectId, responsavelId)
  }

  async updateTap(projectId: string, tapStatus: string) {
    if (!['PENDENTE', 'ENTREGUE'].includes(tapStatus)) {
      throw new AppError('Status TAP inválido. Use PENDENTE ou ENTREGUE.')
    }
    const project = await this.repository.findById(projectId)
    if (!project) throw new AppError('Projeto não encontrado.', 404)
    return this.repository.updateTap(projectId, tapStatus as TapStatus)
  }
}
