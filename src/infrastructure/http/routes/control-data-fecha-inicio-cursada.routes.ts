import { Router } from 'express';
import { ControlDataFechaInicioCursadaController } from '../controllers/control-data-fecha-inicio-cursada.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import {
    CreateControlDataDto,
    UpdateControlDataDto,
} from '../../../application/dtos/control-data-fecha-inicio-cursada.dto';
import { expressAsyncHandler } from '../utils/express-async-handler';

const router = Router();

router.get(
    '/',
    expressAsyncHandler(ControlDataFechaInicioCursadaController.getAll)
);
router.get(
    '/:id',
    expressAsyncHandler(ControlDataFechaInicioCursadaController.getById)
);
router.post(
    '/',
    validationMiddleware(CreateControlDataDto),
    expressAsyncHandler(ControlDataFechaInicioCursadaController.create)
);
router.put(
    '/:id',
    validationMiddleware(UpdateControlDataDto),
    expressAsyncHandler(ControlDataFechaInicioCursadaController.update)
);

export { router as controlDataFechaInicioCursadaRouter };
