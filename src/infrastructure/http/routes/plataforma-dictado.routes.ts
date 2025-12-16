import { Router } from 'express';
import { PlataformaDictadoController } from '../controllers/plataforma-dictado.controller';

const router = Router();

router.get('/', PlataformaDictadoController.getAll);
router.get('/:cod', PlataformaDictadoController.getByCod);
router.post('/', PlataformaDictadoController.create);
router.put('/:cod', PlataformaDictadoController.update);

export { router as plataformaDictadoRouter };
