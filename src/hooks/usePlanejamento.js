import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { planejamentoApi } from '../api/planejamento.api'

const KEYS = {
  all:      () => ['planejamento'],
  projetos: (f) => ['planejamento', 'projetos', f],
  controle: (f) => ['planejamento', 'controle', f],
  detail:   (id) => ['planejamento', 'projetos', id],
}

export function useProjetos(filters = {}) {
  return useQuery({
    queryKey: KEYS.projetos(filters),
    queryFn:  () => planejamentoApi.listProjetos(filters),
  })
}

export function useControle(filters = {}) {
  return useQuery({
    queryKey: KEYS.controle(filters),
    queryFn:  () => planejamentoApi.listControle(filters),
  })
}

export function useProjetoDetail(id) {
  return useQuery({
    queryKey: KEYS.detail(id),
    queryFn:  () => planejamentoApi.getById(id),
    enabled:  !!id,
  })
}

export function useCreateProjeto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: planejamentoApi.createProjeto,
    onSuccess:  () => qc.invalidateQueries({ queryKey: KEYS.all() }),
  })
}

export function useUpdateProjeto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => planejamentoApi.updateProjeto(id, data),
    onSuccess:  () => qc.invalidateQueries({ queryKey: KEYS.all() }),
  })
}

export function useCancelProjeto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => planejamentoApi.cancelProjeto(id),
    onSuccess:  () => qc.invalidateQueries({ queryKey: KEYS.all() }),
  })
}
