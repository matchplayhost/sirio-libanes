import { Router } from 'express'
import { PlanejamentoController } from './planejamento.controller'

const router     = Router()
const controller = new PlanejamentoController()

// ATENÇÃO: /controle deve vir antes de /:id para não ser capturado como parâmetro
router.get   ('/projetos/controle', controller.listControle.bind(controller))
router.get   ('/projetos',          controller.listAll.bind(controller))
router.get   ('/projetos/:id',      controller.getById.bind(controller))
router.post  ('/projetos',          controller.create.bind(controller))
router.patch ('/projetos/:id',      controller.update.bind(controller))
router.delete('/projetos/:id',      controller.cancel.bind(controller))

export default router
