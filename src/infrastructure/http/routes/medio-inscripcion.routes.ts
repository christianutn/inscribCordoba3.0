import { Router } from 'express';
import { MedioInscripcionController } from '../controllers/medio-inscripcion.controller';

const router = Router();

router.get('/', MedioInscripcionController.getAll);
router.get('/:cod', MedioInscripcionController.getByCod);
router.post('/', MedioInscripcionController.create);
router.put('/:cod', MedioInscripcionController.update);

export { router as medioInscripcionRouter };
