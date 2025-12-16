import { Router } from 'express';
import { MinisterioController } from '../controllers/ministerio.controller';

import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateMinisterioDto, UpdateMinisterioDTO } from '../../../application/dtos/create-ministerio.dto';

const router = Router();

router.get('/', MinisterioController.getAll);
router.post('/', validationMiddleware(CreateMinisterioDto), MinisterioController.create);
router.put('/', validationMiddleware(UpdateMinisterioDTO), MinisterioController.update);

export { router as ministerioRouter };
