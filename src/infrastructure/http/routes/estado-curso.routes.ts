import { Router } from 'express';
import { EstadoCursoController } from '../controllers/estado-curso.controller';

const router = Router();

router.get('/', EstadoCursoController.getAll);
router.get('/:codigo', EstadoCursoController.getByCodigo);
router.post('/', EstadoCursoController.create);
router.put('/:codigo', EstadoCursoController.update);

export { router as estadoCursoRouter };
