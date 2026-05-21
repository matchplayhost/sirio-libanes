import { Router } from 'express'
import { ProjetosController } from './projetos.controller'

const router     = Router()
const controller = new ProjetosController()

// ATENÇÃO: rotas estáticas (/novos, /lista) antes de rotas dinâmicas (/:id/...)
router.get  ('/novos',              controller.getNovos.bind(controller))
router.get  ('/lista',              controller.getLista.bind(controller))
router.post ('/:id/assumir',        controller.assumir.bind(controller))
router.patch('/:id/responsavel',    controller.updateResponsavel.bind(controller))
router.patch('/:id/tap',            controller.updateTap.bind(controller))

export default router
