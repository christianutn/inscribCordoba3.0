import { Router } from 'express';
import { EstadoNotaAutorizacionController } from '../controllers/estado-nota-autorizacion.controller';

const router = Router();

router.get('/', EstadoNotaAutorizacionController.getAll);
router.get('/:cod', EstadoNotaAutorizacionController.getByCod);
router.post('/', EstadoNotaAutorizacionController.create);
router.put('/:cod', EstadoNotaAutorizacionController.update);

export { router as estadoNotaAutorizacionRouter };
