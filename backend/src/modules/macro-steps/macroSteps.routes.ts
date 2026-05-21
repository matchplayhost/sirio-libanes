import { Router } from 'express'
import { MacroStepsController } from './macroSteps.controller'

const router     = Router()
const controller = new MacroStepsController()

router.get  ('/',    controller.getByProject.bind(controller))
router.post ('/',    controller.create.bind(controller))
router.patch('/:id', controller.update.bind(controller))

export default router
