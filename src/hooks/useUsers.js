import { useQuery } from '@tanstack/react-query'
import { usersApi } from '../api/users.api'

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn:  usersApi.listAll,
    staleTime: 5 * 60 * 1000, // Lista de usuários muda raramente — cache de 5 min
  })
}
