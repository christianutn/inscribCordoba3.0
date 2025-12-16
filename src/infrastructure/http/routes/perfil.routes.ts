import { Router } from 'express';
import { PerfilController } from '../controllers/perfil.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreatePerfilDto, UpdatePerfilDto } from '../../../application/dtos/perfil.dto';

const router = Router();

router.get('/', PerfilController.getAll);
router.get('/:cod', PerfilController.getByCod);
router.post('/', validationMiddleware(CreatePerfilDto), PerfilController.create);
router.put('/:cod', validationMiddleware(UpdatePerfilDto), PerfilController.update);
router.delete('/:cod', PerfilController.delete);

export { router as perfilRouter };
