import { Router } from 'express';
import { AvisoController } from '../controllers/aviso.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateAvisoDto } from '../../../application/dtos/aviso.dto';

const router = Router();

router.get('/', AvisoController.getAll);
router.get('/:id', AvisoController.getById);
router.post('/', validationMiddleware(CreateAvisoDto), AvisoController.create);
router.put('/:id', validationMiddleware(CreateAvisoDto), AvisoController.update);
router.delete('/:id', AvisoController.delete);

export { router as avisoRouter };
