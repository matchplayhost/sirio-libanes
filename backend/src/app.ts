import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import 'express-async-errors'

import { errorHandler } from './shared/middleware/errorHandler'
import { requestLogger } from './shared/middleware/requestLogger'
import planejamentoRoutes from './modules/planejamento/planejamento.routes'
import projetosRoutes from './modules/projetos/projetos.routes'
import usersRoutes from './modules/users/users.routes'
import macroStepsRoutes from './modules/macro-steps/macroSteps.routes'

const app = express()

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
}))

app.use(express.json())
app.use(requestLogger)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/planejamento', planejamentoRoutes)
app.use('/api/projetos',     projetosRoutes)
app.use('/api/users',        usersRoutes)
app.use('/api/macro-steps',  macroStepsRoutes)

app.use(errorHandler)

export default app
