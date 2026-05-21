import { prisma } from '../../shared/database/prisma'

export class UsersRepository {
  findAll() {
    return prisma.user.findMany({
      where:   { ativo: true },
      select:  { id: true, nome: true, email: true, role: true },
      orderBy: { nome: 'asc' },
    })
  }

  findById(id: string) {
    return prisma.user.findUnique({
      where:  { id },
      select: { id: true, nome: true, email: true, role: true },
    })
  }
}
