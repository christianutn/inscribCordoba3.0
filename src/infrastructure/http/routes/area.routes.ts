import { Router } from 'express';
import { AreaController } from '../controllers/area.controller';

import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateAreaDto, UpdateAreaDto } from '../../../application/dtos/create-area.dto';

const router = Router();

router.get('/', AreaController.getAll);
router.post('/', validationMiddleware(CreateAreaDto), AreaController.create);
router.put('/', validationMiddleware(UpdateAreaDto), AreaController.update);

export { router as areaRouter };
