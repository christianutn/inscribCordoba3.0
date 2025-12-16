import { Router } from 'express';
import { CursoController } from '../controllers/curso.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateCursoDto, UpdateCursoDto } from '../../../application/dtos/create-curso.dto';

const router = Router();

router.get('/', CursoController.getAll);
router.get('/:cod', CursoController.getById);
router.post(
    '/',
    validationMiddleware(CreateCursoDto),
    CursoController.create
);
router.put(
    '/:cod',
    validationMiddleware(UpdateCursoDto),
    CursoController.update
);

export { router as cursoRoutes };
