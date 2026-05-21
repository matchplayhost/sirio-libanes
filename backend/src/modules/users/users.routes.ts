import { Router } from 'express'
import { UsersController } from './users.controller'

const router     = Router()
const controller = new UsersController()

router.get('/',    controller.listAll.bind(controller))
router.get('/:id', controller.getById.bind(controller))

export default router
