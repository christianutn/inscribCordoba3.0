import { Router } from 'express';
import { PersonaController } from '../controllers/persona.controller';

const router = Router();

router.get('/', PersonaController.getAll);
router.get('/:cuil', PersonaController.getByCuil);
router.post('/', PersonaController.create);
router.put('/:cuil', PersonaController.update);

export { router as personaRouter };
