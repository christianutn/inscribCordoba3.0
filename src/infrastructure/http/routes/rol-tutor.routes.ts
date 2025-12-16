import { Router } from 'express';
import { RolTutorController } from '../controllers/rol-tutor.controller';

const router = Router();

router.get('/', RolTutorController.getAll);
router.get('/:cod', RolTutorController.getByCod);
router.post('/', RolTutorController.create);
router.put('/:cod', RolTutorController.update);

export { router as rolTutorRouter };
