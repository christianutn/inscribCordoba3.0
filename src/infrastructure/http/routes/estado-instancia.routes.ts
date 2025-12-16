import { Router } from 'express';
import { EstadoInstanciaController } from '../controllers/estado-instancia.controller';

const router = Router();

router.get('/', EstadoInstanciaController.getAll);
router.get('/:cod', EstadoInstanciaController.getByCod);
router.post('/', EstadoInstanciaController.create);
router.put('/:cod', EstadoInstanciaController.update);

export { router as estadoInstanciaRouter };
