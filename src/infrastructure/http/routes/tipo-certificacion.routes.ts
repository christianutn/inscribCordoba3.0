import { Router } from 'express';
import { TipoCertificacionController } from '../controllers/tipo-certificacion.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateTipoCertificacionDto, UpdateTipoCertificacionDto } from '../../../application/dtos/tipo-certificacion.dto';

const router = Router();

router.get('/', TipoCertificacionController.getAll);
router.get('/:cod', TipoCertificacionController.getByCod);
router.post('/', validationMiddleware(CreateTipoCertificacionDto), TipoCertificacionController.create);
router.put('/:cod', validationMiddleware(UpdateTipoCertificacionDto), TipoCertificacionController.update);
router.delete('/:cod', TipoCertificacionController.delete);

export { router as tipoCertificacionRouter };
