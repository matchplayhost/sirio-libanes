import { apiClient } from './client'

export const planejamentoApi = {
  listProjetos: (filters = {}) =>
    apiClient.get('/planejamento/projetos', { params: filters }).then((r) => r.data),

  listControle: (filters = {}) =>
    apiClient.get('/planejamento/projetos/controle', { params: filters }).then((r) => r.data),

  getById: (id) =>
    apiClient.get(`/planejamento/projetos/${id}`).then((r) => r.data),

  createProjeto: (data) =>
    apiClient.post('/planejamento/projetos', data).then((r) => r.data),

  updateProjeto: (id, data) =>
    apiClient.patch(`/planejamento/projetos/${id}`, data).then((r) => r.data),

  cancelProjeto: (id) =>
    apiClient.delete(`/planejamento/projetos/${id}`).then((r) => r.data),
}
