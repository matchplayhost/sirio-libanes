import { apiClient } from './client'

export const usersApi = {
  listAll: () =>
    apiClient.get('/users').then((r) => r.data),

  getById: (id) =>
    apiClient.get(`/users/${id}`).then((r) => r.data),
}
