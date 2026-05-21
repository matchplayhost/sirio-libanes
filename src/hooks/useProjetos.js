import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { projetosApi } from '../api/projetos.api'

const KEYS = {
  all:    () => ['projetos'],
  novos:  () => ['projetos', 'novos'],
  lista:  () => ['projetos', 'lista'],
}

export function useNovos() {
  return useQuery({
    queryKey: KEYS.novos(),
    queryFn:  projetosApi.getNovos,
  })
}

export function useLista() {
  return useQuery({
    queryKey: KEYS.lista(),
    queryFn:  projetosApi.getLista,
  })
}

export function useAssumirProjeto() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, responsavelId }) => projetosApi.assumir(id, responsavelId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: KEYS.novos() })
      qc.invalidateQueries({ queryKey: KEYS.lista() })
      // Invalida Planejamento também (status do projeto muda)
      qc.invalidateQueries({ queryKey: ['planejamento'] })
    },
  })
}

export function useUpdateResponsavel() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, responsavelId }) => projetosApi.updateResponsavel(id, responsavelId),
    onSuccess:  () => qc.invalidateQueries({ queryKey: KEYS.all() }),
  })
}

export function useUpdateTap() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, tapStatus }) => projetosApi.updateTap(id, tapStatus),
    onSuccess:  () => qc.invalidateQueries({ queryKey: KEYS.lista() }),
  })
}
