import { Router } from 'express';
import { TipoCapacitacionController } from '../controllers/tipo-capacitacion.controller';

const router = Router();

router.get('/', TipoCapacitacionController.getAll);
router.get('/:cod', TipoCapacitacionController.getByCod);
router.post('/', TipoCapacitacionController.create);
router.put('/:cod', TipoCapacitacionController.update);

export { router as tipoCapacitacionRouter };
