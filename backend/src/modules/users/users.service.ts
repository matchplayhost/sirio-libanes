import { AppError } from '../../shared/middleware/errorHandler'
import { UsersRepository } from './users.repository'

export class UsersService {
  private repository = new UsersRepository()

  listAll() {
    return this.repository.findAll()
  }

  async getById(id: string) {
    const user = await this.repository.findById(id)
    if (!user) throw new AppError('Usuário não encontrado.', 404)
    return user
  }
}
