import { Router } from 'express';
import { AreaTematicaController } from '../controllers/area-tematica.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateAreaTematicaDto, UpdateAreaTematicaDto } from '../../../application/dtos/area-tematica.dto';

const router = Router();

router.get('/', AreaTematicaController.getAll);
router.get('/:cod', AreaTematicaController.getByCod);
router.post('/', validationMiddleware(CreateAreaTematicaDto), AreaTematicaController.create);
router.put('/:cod', validationMiddleware(UpdateAreaTematicaDto), AreaTematicaController.update);
router.delete('/:cod', AreaTematicaController.delete);

export { router as areaTematicaRouter };
