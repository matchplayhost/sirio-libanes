import { apiClient } from './client'

export const projetosApi = {
  getNovos: () =>
    apiClient.get('/projetos/novos').then((r) => r.data),

  getLista: () =>
    apiClient.get('/projetos/lista').then((r) => r.data),

  assumir: (id, responsavelId) =>
    apiClient.post(`/projetos/${id}/assumir`, { responsavelId }).then((r) => r.data),

  updateResponsavel: (id, responsavelId) =>
    apiClient.patch(`/projetos/${id}/responsavel`, { responsavelId }).then((r) => r.data),

  updateTap: (id, tapStatus) =>
    apiClient.patch(`/projetos/${id}/tap`, { tapStatus }).then((r) => r.data),
}
