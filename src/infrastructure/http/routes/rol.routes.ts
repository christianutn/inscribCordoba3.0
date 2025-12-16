import { Router } from 'express';
import { RolController } from '../controllers/rol.controller';

const router = Router();

router.get('/', RolController.getAll);
router.get('/:cod', RolController.getByCod);
router.post('/', RolController.create);
router.put('/:cod', RolController.update);

export { router as rolRouter };
