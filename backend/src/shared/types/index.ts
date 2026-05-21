import { Prisma } from '@prisma/client'

export type PrismaTransaction = Omit<
  Prisma.TransactionClient,
  '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
>

export interface ProjectFilters {
  status?: string
  unidade?: string
  complexidade?: string
  search?: string
  page?: number
  limit?: number
}
